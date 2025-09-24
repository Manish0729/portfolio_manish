# Manish Kumar's Portfolio

A modern, interactive portfolio showcasing AI/ML and full-stack development projects with a neural network-inspired design.

## Features

- **Interactive 3D Neural Network Visualization** - Explore projects through an immersive brain-like interface
- **Classic Portfolio View** - Traditional layout with project showcases
- **Persistent Like System** - Users can like projects with serverless backend storage
- **Responsive Design** - Optimized for all device sizes
- **Modern Tech Stack** - Built with Next.js, React, Framer Motion, and Three.js

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber
- **Animations**: Framer Motion
- **Database**: Vercel KV (Redis)
- **Deployment**: Vercel

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd Portfolio_manish
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Vercel KV Database Configuration
KV_URL=your_kv_url_here
KV_REST_API_URL=your_kv_rest_api_url_here
KV_REST_API_TOKEN=your_kv_rest_api_token_here
KV_REST_API_READ_ONLY_TOKEN=your_kv_read_only_token_here
```

### 3. Setting Up Vercel KV Database

1. **Go to your Vercel Dashboard**:
   - Visit [vercel.com/dashboard](https://vercel.com/dashboard)
   - Select your portfolio project

2. **Create a KV Database**:
   - Navigate to the "Storage" tab
   - Click "Create Database"
   - Choose "KV" (Key-Value)
   - Give it a name (e.g., "portfolio-likes")
   - Select your preferred region

3. **Get Your Environment Variables**:
   - Once created, go to your KV database settings
   - Copy the following values:
     - `KV_URL`
     - `KV_REST_API_URL`
     - `KV_REST_API_TOKEN`
     - `KV_REST_API_READ_ONLY_TOKEN`
   - Paste them into your `.env.local` file

4. **Deploy to Vercel**:
   - Connect your GitHub repository to Vercel
   - Add the environment variables in Vercel dashboard → Settings → Environment Variables
   - Deploy your project

### 4. Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── likes/
│   │       └── [projectId]/
│   │           └── route.ts          # Like system API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── classic-view/                 # Traditional portfolio view
│   ├── interactive-view/             # 3D neural network view
│   └── ui/                          # Reusable UI components
├── data/
│   ├── index.ts                     # Portfolio data
│   └── types.ts                     # TypeScript interfaces
└── lib/
    └── kv.ts                        # Vercel KV utilities
```

## Features Overview

### Interactive View
- 3D neural network visualization
- Clickable pathways to projects
- Smooth animations and transitions

### Classic View
- Clean, professional layout
- Project showcases with images
- Skills section with custom logos
- Experience timeline
- Contact form

### Like System
- Persistent like counts using Vercel KV
- localStorage for user preferences
- Optimistic UI updates
- Heart icon with filled/outlined states

## Customization

### Adding New Projects
Edit `src/data/index.ts` to add new projects:

```typescript
{
  id: "unique-project-id",
  title: "Project Title",
  description: "Project description...",
  tech: ["Technology1", "Technology2"],
  github: "https://github.com/username/repo",
  liveDemo: "https://project-demo.com", // Optional
  image: "/assets/projects/project-image.png",
  isMajor: true, // Optional: for major project badge
  award: "🏆 Award Text" // Optional: for award badge
}
```

### Updating Skills
Modify the `skills` array in `src/data/index.ts`:

```typescript
{ name: "Skill Name", position: [x, y, z], icon: "🎯" }
```

### Custom Styling
- Colors are defined in `src/app/globals.css`
- Component-specific styles use Tailwind CSS
- 3D scene customization in `src/components/interactive-view/`

## Deployment

The project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **Email**: manishkumar.boss50403@gmail.com
- **LinkedIn**: [Manish Kumar](https://www.linkedin.com/in/manish-k-7087b529a)
- **GitHub**: [Manish0729](https://github.com/Manish0729)
- **HackerRank**: [manishkumar_bos1](https://www.hackerrank.com/profile/manishkumar_bos1)