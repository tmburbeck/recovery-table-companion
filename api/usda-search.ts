// api/usda-search.ts
// Vercel Serverless Function — proxies USDA FoodData Central search.
// The API key lives only in server-side env vars (never in client code).

export const config = { runtime: 'nodejs' }

type UsdaNutrient = {
  nutrientId?: number
  nutrientName?: string
  value?: number
  unitName?: string
}

type UsdaFood = {
  fdcId: number
  description: string
  brandOwner?: string
  brandName?: string
  gtinUpc?: string
  dataType?: string
  foodNutrients?: UsdaNutrient[]
  servingSize?: number
  servingSizeUnit?: string
}

interface HandlerRequest {
  query: Record<string, string | string[] | undefined>
}

interface HandlerResponse {
  status: (code: number) => HandlerResponse
  json: (body: unknown) => void
}

export default async function handler(req: HandlerRequest, res: HandlerResponse) {
  const raw = req.query.query
  const query = Array.isArray(raw) ? raw[0] : raw
  if (!query || !query.trim()) {
    res.status(400).json({ error: 'query is required' })
    return
  }

  const key = process.env.USDA_API_KEY
  if (!key) {
    res.status(500).json({ error: 'USDA_API_KEY not configured' })
    return
  }

  const url = new URL('https://api.nal.usda.gov/fdc/v1/foods/search')
  url.searchParams.set('api_key', key)
  url.searchParams.set('query', query.trim())
  // Search all relevant data types: Branded (packaged) + generic foods
  url.searchParams.append('dataType', 'Branded')
  url.searchParams.append('dataType', 'Foundation')
  url.searchParams.append('dataType', 'SR Legacy')
  url.searchParams.set('pageSize', '25')

  try {
    const upstream = await fetch(url.toString())
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: `USDA request failed (${upstream.status})` })
      return
    }
    const data = (await upstream.json()) as { foods?: UsdaFood[] }
    const foods = (data.foods ?? []).map((f) => ({
      fdcId: f.fdcId,
      description: f.description,
      brandOwner: f.brandOwner,
      brandName: f.brandName,
      gtinUpc: f.gtinUpc,
      dataType: f.dataType,
      foodNutrients: f.foodNutrients,
      servingSize: f.servingSize,
      servingSizeUnit: f.servingSizeUnit,
    }))
    res.status(200).json({ foods })
  } catch (e) {
    res.status(502).json({ error: 'USDA request failed' })
  }
}

