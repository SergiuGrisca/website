'use client'

import { createAgent, registerTools } from '@ui-sdk/react/agent'
import { useEffect, useState } from 'react'

export default function UiAgentBridge() {
  const [agent] = useState(() => createAgent())

  useEffect(() => registerTools(agent, { allow: () => true }), [agent])

  return null
}
