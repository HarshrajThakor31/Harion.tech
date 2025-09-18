export interface ActionSuccess<T> { ok: true; data: T }
export interface ActionFailure { ok: false; error: { message: string; code?: string; cause?: string } }
export type ActionResult<T> = ActionSuccess<T> | ActionFailure

export async function actionWrapper<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await fn()
    return { ok: true, data }
  } catch (e: any) {
    return { ok: false, error: { message: e?.message || 'Unknown error', code: e?.code, cause: e?.cause?.message } }
  }
}
