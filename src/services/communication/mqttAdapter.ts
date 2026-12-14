export interface MqttAdapterConfig {
  brokerUrl: string
  topics: string[]
}

export class MqttAdapter {
  private readonly config: MqttAdapterConfig

  constructor(config: MqttAdapterConfig) {
    this.config = config
  }

  describe() {
    return {
      brokerConfigured: Boolean(this.config.brokerUrl),
      topics: this.config.topics,
      status: this.config.brokerUrl ? 'Integration-ready' : 'Local simulation',
    }
  }
}
