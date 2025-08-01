import type { TokenResponse } from './types'

class SumUpAuthService {
  private accessToken: string | null = null
  private tokenExpiry: Date | null = null
  private refreshTimeout: NodeJS.Timeout | null = null

  async getAccessToken(): Promise<string> {
    if (this.tokenValid()) {
      return this.accessToken!
    }
    return this.fetchNewToken()
  }

  private async fetchNewToken(): Promise<string> {
    try {
      const response = await fetch('https://api.sumup.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: process.env.SUMUP_CLIENT_ID!,
          client_secret: process.env.SUMUP_CLIENT_SECRET!,
        }),
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch token: ${response.statusText}`)
      }

      const data: TokenResponse = await response.json()
      this.accessToken = data.access_token
      this.tokenExpiry = new Date(Date.now() + (data.expires_in * 1000 - 30000)) // 30s buffer

      // Schedule token refresh
      this.scheduleTokenRefresh(data.expires_in)
      
      return data.access_token
    } catch (error) {
      console.error('SumUp authentication error:', error)
      throw error
    }
  }

  private scheduleTokenRefresh(expiresIn: number): void {
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout)
    }

    // Refresh 1 minute before expiration
    const refreshTime = (expiresIn - 60) * 1000
    this.refreshTimeout = setTimeout(() => {
      this.fetchNewToken().catch(console.error)
    }, refreshTime)
  }

  private tokenValid(): boolean {
    return !!this.accessToken && !!this.tokenExpiry && this.tokenExpiry > new Date()
  }

  clearTokens(): void {
    this.accessToken = null
    this.tokenExpiry = null
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout)
    }
  }
}

export const sumUpAuth = new SumUpAuthService()
