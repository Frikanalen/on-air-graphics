import { afterEach, expect, it, vi } from "vitest"
import { api } from "../../core/network"
import { fetchGrants, fetchSceduleItems } from "./fetchScheduleItems"

afterEach(() => vi.restoreAllMocks())

it("asks for programmes over the same days as airtime", async () => {
  const get = vi.spyOn(api, "get").mockResolvedValue({ data: { results: [] } })
  await fetchSceduleItems()
  await fetchGrants()
  const [items, grants] = get.mock.calls.map(
    ([, config]) => config?.params as { days: number },
  )
  expect(items.days).toBe(2)
  expect(grants.days).toBe(items.days)
})
