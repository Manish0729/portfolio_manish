import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const repo = searchParams.get('repo');

    if (!repo) {
      return NextResponse.json(
        { error: 'Repository name is required' },
        { status: 400 }
      );
    }

    // Get GitHub access token from environment variables
    const githubToken = process.env.GITHUB_ACCESS_TOKEN;

    if (!githubToken) {
      return NextResponse.json(
        { error: 'GitHub access token not configured' },
        { status: 500 }
      );
    }

    // Fetch repository data from GitHub API
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        'Authorization': `token ${githubToken}`,
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'portfolio-app'
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: 'Repository not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json(
        { error: 'Failed to fetch repository data' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    return NextResponse.json({
      stars: data.stargazers_count,
      repo: repo,
      name: data.name,
      description: data.description,
      url: data.html_url
    });

  } catch (error) {
    console.error('GitHub API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
