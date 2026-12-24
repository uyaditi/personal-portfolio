export type Highlight = {
  title: string
  stat?: string
  tags: string[]
  description: string
}

export type Experience = {
  role: string
  company: string
  location: string
  period: string
  current?: boolean
  highlights: Highlight[]
}

// Ordered newest → oldest; the timeline reads top to bottom.
export const experiences: Experience[] = [
  {
    role: 'Data Scientist',
    company: 'Arya.ai',
    location: 'Mumbai',
    period: 'Present',
    current: true,
    highlights: [
      {
        title: 'Transaction Agent System · SBI Bank',
        stat: '94% task success',
        tags: ['Multi-Agent', 'FastAPI', 'WebSockets', 'Redis', 'PostgreSQL', 'Whisper'],
        description:
          'Real-time voice and chat multi-agent system for SME banking, coordinating agents for intent detection, payee analysis, compliance and payment recommendations, with guardrails and human-in-the-loop approval. 98% routing accuracy on 5,000 real queries and 40% faster transaction initiation.',
      },
      {
        title: 'AI Cheque Truncation System',
        stat: '30,000+ cheques/hr',
        tags: ['YOLO', 'OCR', 'ConvNeXtV2', 'ONNX', 'OpenVINO'],
        description:
          'Rebuilt a 10-year-old cheque pipeline with YOLO field detection, handwritten OCR, MICR extraction and a ConvNeXtV2 signature verifier with cross-attention. INT8 quantization gave a 2× CPU speedup, sub-second latency and 95% extraction accuracy.',
      },
      {
        title: 'Transaction Anomaly Detection · iCashPro',
        stat: '95% recall',
        tags: ['XGBoost', 'Semi-supervised labelling', 'Clustering'],
        description:
          'Fraud-risk pipeline over 60,000+ SME transactions a day. Rule-based pre-filtering and clustering labelled highly imbalanced data (~3% suspicious) for an XGBoost model, cutting manual review by 20%.',
      },
      {
        title: 'AI Services Assistant · Ministry of Finance, UAE',
        stat: '400+ pages indexed',
        tags: ['Multimodal RAG', 'ChromaDB', 'asyncio', 'FastAPI'],
        description:
          'Multimodal RAG assistant for the Ministry’s public portal. Metadata-aware chunking across text, tables and images, with hybrid BM25 + semantic retrieval, cross-encoder reranking and query expansion.',
      },
    ],
  },
  {
    role: 'SDE Intern',
    company: 'Engaze',
    location: 'Mumbai',
    period: 'Aug 2024 – Oct 2024',
    highlights: [
      {
        title: 'Faster recommendation services',
        stat: '60% lower latency',
        tags: ['Django', 'Microservices', 'Async', 'Caching'],
        description:
          'Optimized Django microservices for recommendation and data processing with async workflows, caching, indexing and connection pooling, cutting query time from 200 ms to 100 ms.',
      },
      {
        title: 'Auth and content moderation',
        stat: '+10% engagement',
        tags: ['JWT', 'Profanity detection', 'Face verification'],
        description:
          'Built JWT authentication with refresh-token rotation, plus content moderation with profanity detection and face verification.',
      },
    ],
  },
  {
    // Second internship: fill in when ready.
    role: 'Internship',
    company: 'To be added',
    location: '',
    period: 'TBA',
    highlights: [],
  },
]
