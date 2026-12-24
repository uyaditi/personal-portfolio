export type Project = {
  name: string
  description: string
  skills: string[]
  tags: string[]
  link?: { label: string; href: string }
}

export const projects: Project[] = [
  {
    // Placeholder name: rename to the project's real name.
    name: 'Retail Analytics Platform',
    description:
      'Serverless retail analytics platform on AWS, with event-driven pipelines (Lambda, S3) processing store data in real time for shelf monitoring, inventory tracking and customer insights. Async FastAPI services and a RAG-based insights engine over vector search power out-of-stock detection, demand forecasting and context-aware restocking recommendations for store owners.',
    skills: ['AWS Lambda', 'S3', 'FastAPI', 'RAG', 'Vector search'],
    tags: ['AWS', 'Serverless', 'FastAPI', 'RAG'],
  },
  {
    name: 'FLARE',
    description:
      'Autonomous firefighting robot with real-time fire and smoke detection, reaching 88% detection accuracy with OpenCV and thermal sensors. A sensor fusion algorithm combines visual and thermal signals to stay reliable across changing lighting, driving an Arduino-controlled water-targeting and suppression system.',
    skills: ['OpenCV', 'Thermal sensors', 'Sensor fusion', 'Arduino'],
    tags: ['Computer Vision', 'OpenCV', 'Arduino', 'Robotics'],
    link: { label: 'Demo', href: 'https://youtube.com/shorts/Kq7IXwTTSak?feature=shared' },
  },
  {
    name: 'ezMoney',
    description:
      'Voice-first agentic financial coach for India’s gig workers and freelancers, with natural-language conversations, personalized recommendations and proactive alerts. A Financial Twin simulation engine handles cash-flow forecasting, budget analysis and what-if scenarios, helping users weigh spending decisions, savings strategies and goals.',
    skills: ['Python', 'Agentic AI', 'Generative AI', 'Voice AI'],
    tags: ['Agents', 'Voice AI', 'GenAI', 'Fintech'],
  },
]
