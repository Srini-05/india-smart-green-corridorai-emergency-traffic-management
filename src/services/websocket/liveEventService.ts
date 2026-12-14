export type LiveEventHandler = (event: unknown) => void

export class LiveEventService {
  private socket?: WebSocket

  connect(handler: LiveEventHandler) {
    const url = import.meta.env.VITE_WS_URL
    if (!url) return () => undefined
    this.socket = new WebSocket(url)
    this.socket.onmessage = (message) => {
      try {
        handler(JSON.parse(message.data))
      } catch {
        handler({ type: 'raw', payload: message.data })
      }
    }
    this.socket.onclose = () => undefined
    return () => this.socket?.close()
  }
}
