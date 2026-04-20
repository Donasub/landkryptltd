export interface Land {
  id: string;
  title: string;
  location: string;
  size: string;
  price: number;
  owner: string;
  description: string;
  image: string;
  totalStaked: number;
  uniqueStakers: number;
  status: 'pending' | 'verified' | 'rejected' | 'listed';
  documentUrl?: string;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  creator: string;
  landId: string;
  status: 'active' | 'passed' | 'rejected' | 'executed';
  votesFor: number;
  votesAgainst: number;
  deadline: Date;
}

export interface StakedNFT {
  id: string;
  landId: string;
  amount: number;
  timestamp: Date;
  returns: number;
}

export interface UserBalance {
  LKUSD: number;
  LKST: number;
  totalStaked: number;
  totalReturns: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: Date;
}