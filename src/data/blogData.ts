import { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Land Verification: Digital Solutions for a Global Market',
    slug: 'future-of-land-verification',
    category: 'Digital Verification',
    excerpt: 'Explore how blockchain technology is revolutionizing land title verification and ownership tracking.',
    content: `
      The traditional process of verifying land ownership has long been plagued by inefficiencies, fraud, and lengthy bureaucratic procedures. LandKrypt's digital verification system, powered by blockchain technology, is changing this landscape forever.

      Our Anthos system provides:
      - Immutable record-keeping
      - Real-time verification
      - Global accessibility
      - Fraud prevention
      - Instant ownership tracking

      Through advanced cryptographic techniques and distributed ledger technology, we're making land verification more secure, efficient, and accessible than ever before.
    `,
    image: 'https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg',
    author: 'Dr. Sarah Chen',
    date: new Date('2025-01-15')
  },
  {
    id: '2',
    title: 'NFTs: Transforming Global Real Estate Investment',
    slug: 'nfts-transforming-real-estate',
    category: 'Global NFT Platform',
    excerpt: 'How tokenization is making real estate investment more accessible and liquid worldwide.',
    content: `
      The integration of NFTs into real estate is more than just a technological advancement—it's a paradigm shift in how we think about property ownership and investment.

      Benefits of NFT-based real estate:
      - Fractional ownership opportunities
      - Increased market liquidity
      - Lower barriers to entry
      - Global accessibility
      - Transparent ownership history

      Through NFT technology, we're democratizing access to real estate investment and creating new opportunities for investors worldwide.
    `,
    image: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg',
    author: 'Michael Rodriguez',
    date: new Date('2025-01-20')
  },
  {
    id: '3',
    title: 'Smart Investment Strategies in Digital Real Estate',
    slug: 'smart-investment-strategies',
    category: 'Smart Investment',
    excerpt: 'Leveraging blockchain technology for smarter, more profitable real estate investments.',
    content: `
      The integration of smart contracts and blockchain technology is revolutionizing how we approach real estate investment. Through LandKrypt's platform, investors can now access sophisticated investment strategies previously available only to large institutions.

      Key advantages:
      - Automated return distribution
      - Real-time performance tracking
      - Risk diversification
      - Transparent fee structures
      - Instant settlement of transactions

      Learn how our platform is enabling investors to make smarter, more informed decisions in the real estate market.
    `,
    image: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg',
    author: 'Amanda Johnson',
    date: new Date('2025-01-25')
  },
  {
    id: '4',
    title: 'The Power of Community in Real Estate Development',
    slug: 'power-of-community-governance',
    category: 'Community Governance',
    excerpt: 'How decentralized governance is revolutionizing property development decisions.',
    content: `
      Community governance in real estate development is transforming how decisions are made and value is created. Through our DAO system, stakeholders have a direct say in property development and management decisions.

      Benefits of community governance:
      - Aligned interests
      - Transparent decision-making
      - Collective wisdom
      - Fair value distribution
      - Sustainable development

      Discover how our DAO system is creating more equitable and efficient property development processes.
    `,
    image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg',
    author: 'Dr. James Wilson',
    date: new Date('2025-01-30')
  }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};