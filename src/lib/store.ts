'use client';

/* Client-side data layer (localStorage). Vercel-compatible, no server DB. */

export type Role = 'Owner' | 'Admin' | 'Agent' | 'Manager' | 'Project Manager' | 'Developer' | 'Designer' | 'QA' | 'Viewer';
export const ROLES: Role[] = ['Owner', 'Admin', 'Agent', 'Manager', 'Project Manager', 'Developer', 'Designer', 'QA', 'Viewer'];

export type User = {
  id: string;
  username: string;
  password: string;
  role: Role;
  name: string;
  email: string;
  active: boolean;
  createdAt: string;
};

export type StoreSettings = {
  whatsapp: string;
  email: string;
  address: string;
  bankName: string;
  accountTitle: string;
  accountNumber: string;
  iban: string;
  codEnabled: boolean;
  bankEnabled: boolean;
};

export type Store = {
  id: string;
  name: string;
  slug: string;
  category: string;
  country: string;
  currency: string;
  status: 'Active' | 'Setup' | 'Paused';
  description: string;
  agentIds: string[];
  createdAt: string;
  settings: StoreSettings;
};

export type AgentStatus = 'Active' | 'On Leave' | 'Inactive';
export type Agent = {
  id: string;
  userId: string;
  name: string;
  username: string;
  email: string;
  phone: string;
  specialty: string;
  status: AgentStatus;
  storeIds: string[];
  projectIds: string[];
  tasks: number;
  rating: number;
  joinedAt: string;
  agentType?: string;
  description?: string;
  workingState?: 'Working' | 'Idle' | 'Reviewing' | 'Blocked';
  currentTask?: string;
  machine?: string;
  progress?: number;
  stage?: string;
  lastActivity?: string;
  output?: string;
  jobDescription?: string;
  experienceLevel?: string;
  expertise?: string[];
  systemPrompt?: string;
  expectedOutputs?: string[];
  qualityStandards?: string[];
  trainingModules?: string[];
  trainingProgress?: number;
  trainingStatus?: 'Not Started' | 'In Training' | 'Configured';
  handoffRules?: string[];
};

export type ProjectStatus = 'Active' | 'In Progress' | 'Planning' | 'Completed' | 'On Hold';
export type Project = {
  id: string;
  name: string;
  slug: string;
  type: string;
  status: ProjectStatus;
  phase: string;
  description: string;
  storeId: string | null;
  agentIds: string[];
  createdAt: string;
  updatedAt: string;
  business?: string;
  niche?: string;
  client?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  progress?: number;
  tasksTotal?: number;
  tasksDone?: number;
  health?: 'Healthy' | 'Needs Review' | 'Blocked';
  approvalStatus?: 'Not Started' | 'Testing' | 'Awaiting Approval' | 'Approved';
  pipelineStage?: string;
  liveUrl?: string;
  previewUrl?: string;
  localUrl?: string;
  repositoryUrl?: string;
  deploymentStatus?: 'Live' | 'Local Testing' | 'Approved for Deploy' | 'Preview' | 'Not deployed';
  workspacePath?: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  stock: string;
  scale: string;
  drive: string;
  speed: string;
  battery: string;
  runtime: string;
  age: string;
  description: string;
  features: string[];
};

export type OrderStatus = 'Pending (COD)' | 'Awaiting Payment' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
export type Order = {
  id: string;
  storeId: string;
  createdAt: string;
  customer: { name: string; phone: string; email: string; city: string; address: string; note: string };
  items: { id: string; name: string; price: number; qty: number; image: string }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: 'cod' | 'bank';
  status: OrderStatus;
};

export type Activity = { id: string; at: string; actor: string; action: string; entity: string; detail: string };
export type ChatMessage = { id: string; projectId: string; at: string; sender: string; senderType: 'owner' | 'agent' | 'system'; text: string };
export type Report = { id: string; projectId: string; at: string; author: string; type: 'Progress' | 'Build' | 'QA' | 'Bug' | 'Final'; title: string; summary: string; status: 'Open' | 'Resolved' | 'Approved' };
export type Approval = { id: string; projectId: string; at: string; requestedBy: string; stage: string; status: 'Pending' | 'Approved' | 'Changes Requested'; note: string };
export type WorkItem = {
  id: string;
  projectId: string;
  type?: string;
  prompt: string;
  status: 'Queued' | 'Planning' | 'In Progress' | 'Blocked' | 'Completed';
  progress: number;
  currentStep: string;
  assignedAgentIds: string[];
  assignedAgentProfiles?: {
    id: string;
    name: string;
    specialty: string;
    systemPrompt: string;
    expectedOutputs: string[];
    qualityStandards: string[];
    handoffRules: string[];
  }[];
  output: string;
  filesChanged: string[];
  workspacePath: string;
  createdAt: string;
  updatedAt: string;
};

export type Data = {
  users: User[];
  agents: Agent[];
  stores: Store[];
  projects: Project[];
  products: Product[];
  orders: Order[];
  cart: { storeId: string; id: string; qty: number }[];
  activity: Activity[];
  chat: ChatMessage[];
  reports: Report[];
  approvals: Approval[];
  workItems: WorkItem[];
  activeStoreId: string;
  session: string | null;
};

const KEY = 'cc_data_v17';

const IMG = {
  crawler: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=900&auto=format&fit=crop',
  drift: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=900&auto=format&fit=crop',
  monster: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=900&auto=format&fit=crop',
  stunt: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=900&auto=format&fit=crop',
  buggy: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=900&auto=format&fit=crop',
  gt: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=900&auto=format&fit=crop',
  pro: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900&auto=format&fit=crop',
  flip: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=900&auto=format&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=900&auto=format&fit=crop',
  shirt: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop',
  gadget: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=900&auto=format&fit=crop',
  watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop',
};

export function uid(prefix = 'id') {
  return prefix + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
}

function defaultSettings(whatsapp: string, email: string): StoreSettings {
  return {
    whatsapp,
    email,
    address: 'Lahore, Pakistan',
    bankName: 'HBL (Habib Bank Limited)',
    accountTitle: 'Store Account',
    accountNumber: '1234-56789012-03',
    iban: 'PK00HABB0001234567890123',
    codEnabled: true,
    bankEnabled: true,
  };
}

function rcProducts(storeId: string): Product[] {
  const base = [
    ['rc-001', 'Thunder Rock Crawler 4x4', 'off-road', 'Off-Road Crawler', 8500, 9990, 'Best Seller', 4.8, 124, IMG.crawler, [IMG.crawler, IMG.pro, IMG.buggy], 'In Stock', '1:18', '4WD', '20 km/h', 'Rechargeable (USB)', '25-30 min', '6+ years', 'A rugged 4x4 rock crawler built for rough surfaces, carpets, garden tracks, and uneven streets. Strong suspension, grippy tires, and responsive 2.4GHz control.', ['4-wheel drive for better grip', 'Shock-absorbing suspension', '2.4GHz interference-free control', 'Rechargeable battery included', 'Durable off-road tires']],
    ['rc-002', 'Drift King Racer', 'drift', 'Drift & Racing', 6500, 7500, 'Hot', 4.6, 89, IMG.drift, [IMG.drift, IMG.gt, IMG.stunt], 'In Stock', '1:24', 'RWD', '25 km/h', 'Rechargeable (USB)', '20-25 min', '8+ years', 'Built for smooth floors and street-style drifting. Quick acceleration, sharp steering, and a sporty body.', ['Drift-ready tires', 'Sporty racing body', 'Fast steering response', 'Rechargeable battery', 'Great for indoor/outdoor smooth surfaces']],
    ['rc-003', 'Monster Torque Truck', 'monster', 'Monster Truck', 9200, 10500, 'New', 4.7, 56, IMG.monster, [IMG.monster, IMG.crawler, IMG.flip], 'In Stock', '1:16', '2WD High Torque', '18 km/h', 'Rechargeable', '25 min', '6+ years', 'Big wheels, aggressive stance, and monster-truck attitude with strong road presence.', ['Oversized monster tires', 'High-torque motor', 'Impact-resistant body', 'Easy-to-use remote', 'Great gift choice']],
    ['rc-004', 'Stunt Spinner 360', 'stunt', 'Stunt Car', 5800, 6900, 'Popular', 4.5, 73, IMG.stunt, [IMG.stunt, IMG.flip, IMG.drift], 'In Stock', '1:20', 'Dual-side', '15 km/h', 'Rechargeable (USB)', '20-25 min', '5+ years', 'A fun stunt RC car that flips, spins, and keeps going. Double-sided driving means the fun does not stop.', ['360° spins and flips', 'Double-sided driving', 'LED lights', 'Rechargeable battery', 'Kid-friendly controls']],
    ['rc-005', 'Desert Buggy X-Pro', 'off-road', 'Off-Road Buggy', 7800, 8900, 'Value Pick', 4.6, 41, IMG.buggy, [IMG.buggy, IMG.crawler, IMG.pro], 'In Stock', '1:18', '4WD', '22 km/h', 'Rechargeable', '25 min', '8+ years', 'A fast off-road buggy with a sleek shell and stable handling. Great for open spaces.', ['Aerodynamic buggy design', 'Stable handling', '4WD traction', 'Responsive remote', 'Rechargeable battery']],
    ['rc-006', 'Street Racer GT', 'drift', 'Drift & Racing', 7200, 8200, 'Fast', 4.7, 62, IMG.gt, [IMG.gt, IMG.drift, IMG.stunt], 'In Stock', '1:20', 'RWD', '28 km/h', 'Rechargeable (USB)', '20 min', '8+ years', 'A sleek street racer for speed lovers. The GT body and quick response make it perfect for racing.', ['High-speed racing performance', 'Low-profile GT body', 'Precise steering', 'USB rechargeable', '2.4GHz racing']],
    ['rc-007', 'Mega Climb Crawler Pro', 'off-road', 'Off-Road Crawler', 11500, 13500, 'Premium', 4.9, 38, IMG.pro, [IMG.pro, IMG.crawler, IMG.monster], 'Low Stock', '1:16', '4WD', '18 km/h', 'Rechargeable (Upgraded)', '30-35 min', '8+ years', 'Our premium crawler for serious RC fans. Stronger build, better torque, improved suspension.', ['Upgraded motor & torque', 'Metal-look rugged body', 'Longer runtime battery', 'Superior suspension travel', 'Best for outdoor terrain']],
    ['rc-008', 'Flip Master Storm', 'stunt', 'Stunt Car', 6200, 7200, 'Kids Favorite', 4.6, 95, IMG.flip, [IMG.flip, IMG.stunt, IMG.monster], 'In Stock', '1:22', 'Dual-side', '16 km/h', 'Rechargeable (USB)', '25 min', '5+ years', 'A colorful stunt machine with bright LEDs and wild flips. Built to survive tumbles.', ['LED stunt lights', '360 rotation', 'Double-sided action', 'Durable shell', 'Easy controls for kids']],
  ] as const;
  return base.map(r => ({
    id: r[0], storeId, name: r[1], category: r[2], categoryLabel: r[3], price: r[4], oldPrice: r[5], badge: r[6],
    rating: r[7], reviews: r[8], image: r[9], images: [...r[10]], stock: r[11], scale: r[12], drive: r[13], speed: r[14],
    battery: r[15], runtime: r[16], age: r[17], description: r[18], features: [...r[19]],
  }));
}

function simpleProducts(storeId: string, kind: 'fashion' | 'gadget'): Product[] {
  if (kind === 'fashion') return [
    { id: 'ut-001', storeId, name: 'Premium Cotton Hoodie', category: 'apparel', categoryLabel: 'Apparel', price: 3299, oldPrice: 3999, badge: 'Best Seller', rating: 4.7, reviews: 64, image: IMG.fashion, images: [IMG.fashion, IMG.shirt], stock: 'In Stock', scale: 'S–XXL', drive: '—', speed: '—', battery: '—', runtime: '—', age: '—', description: 'Heavyweight cotton hoodie with a clean fit and durable stitching.', features: ['100% cotton', 'Unisex fit', 'Machine washable', 'Multiple colors'] },
    { id: 'ut-002', storeId, name: 'Classic Oxford Shirt', category: 'apparel', categoryLabel: 'Apparel', price: 2799, badge: 'New', rating: 4.5, reviews: 32, image: IMG.shirt, images: [IMG.shirt, IMG.fashion], stock: 'In Stock', scale: 'M–XXL', drive: '—', speed: '—', battery: '—', runtime: '—', age: '—', description: 'Everyday Oxford shirt, tailored for a sharp casual look.', features: ['Breathable fabric', 'Button-down collar', 'Regular fit', 'Easy care'] },
  ];
  return [
    { id: 'tz-001', storeId, name: 'Wireless Headphones Pro', category: 'audio', categoryLabel: 'Audio', price: 5499, oldPrice: 6499, badge: 'Hot', rating: 4.8, reviews: 91, image: IMG.gadget, images: [IMG.gadget, IMG.watch], stock: 'In Stock', scale: 'One Size', drive: 'Bluetooth 5.3', speed: '—', battery: '30h', runtime: '30 hours', age: '—', description: 'Over-ear wireless headphones with deep bass and long battery life.', features: ['Bluetooth 5.3', '30-hour battery', 'Noise isolation', 'Foldable design'] },
    { id: 'tz-002', storeId, name: 'Smart Watch Fit', category: 'wearables', categoryLabel: 'Wearables', price: 4999, badge: 'Popular', rating: 4.6, reviews: 48, image: IMG.watch, images: [IMG.watch, IMG.gadget], stock: 'Low Stock', scale: 'One Size', drive: 'Bluetooth', speed: '—', battery: '7 days', runtime: '7 days', age: '—', description: 'Fitness smart watch with heart-rate tracking and daily activity stats.', features: ['Heart-rate sensor', '7-day battery', 'Water resistant', 'AMOLED display'] },
  ];
}

function seed(): Data {
  const now = new Date().toISOString();
  const stores: Store[] = [
    { id: 's1', name: 'RC Rush Pakistan', slug: 'rc-rush-pakistan', category: 'RC Cars & Toys', country: 'Pakistan', currency: 'PKR', status: 'Active', description: 'Pakistan-focused RC car store with COD and bank transfer.', agentIds: ['a6', 'a7', 'a8', 'a9', 'a10', 'a11', 'a12', 'a13', 'a14', 'a15'], createdAt: now, settings: defaultSettings('+92 300 1234567', 'support@rcrush.pk') },
  ];
  const agentSeed: Array<[string, string, string, string, string, string, 'Working' | 'Idle' | 'Reviewing' | 'Blocked', number, string]> = [
    ['a1', 'Data Analyzer Agent', 'data-analyzer', 'Research & Analytics', 'Analyzes requirements, traffic, users and business data.', 'Discovery handoff closed; positioning evidence archived', 'Idle', 100, 'Discovery complete'],
    ['a2', 'Data Checker Agent', 'data-checker', 'Data Quality', 'Validates datasets, assumptions, inputs and source quality.', 'Content and claims audit closed; illustrative concepts clearly labelled', 'Idle', 100, 'Content QA complete'],
    ['a3', 'Competitor Researcher Agent', 'competitor-researcher', 'Competition Research', 'Studies competitors, positioning, UX patterns and market gaps.', 'Competitor positioning review archived in discovery notes', 'Idle', 100, 'Content QA complete'],
    ['a4', 'All-Rounder Agent', 'all-rounder', 'Cross-functional Support', 'Handles gaps between research, design, development and delivery.', 'Cross-page UX and integration review closed', 'Idle', 100, 'Integration complete'],
    ['a5', 'Project Planner Agent', 'project-planner', 'Planning & Scoping', 'Turns requirements into milestones, tasks, dependencies and plans.', 'Planning handoff closed; release checklist maintained', 'Idle', 100, 'Planning complete'],
    ['a6', 'Backend Developer Agent', 'backend-developer', 'Backend Development', 'Builds APIs, server logic, integrations and secure workflows.', 'Lead API verified with read-only fallback for serverless hosts', 'Idle', 100, 'Integration complete'],
    ['a7', 'Frontend Developer Agent', 'frontend-developer', 'Frontend Development', 'Builds responsive pages, dashboards, components and interactions.', 'Completed 3D sticky hero, full inner pages and responsive polish', 'Idle', 100, 'Build complete'],
    ['a8', 'Database Developer Agent', 'database-developer', 'Database Engineering', 'Designs data models, migrations, indexing and data integrity.', 'MongoDB schema confirmed; Atlas activation pending credentials', 'Idle', 100, 'Database ready'],
    ['a9', 'Testing Agent', 'testing-agent', 'Quality Assurance', 'Runs functional, regression, accessibility and workflow tests.', 'Passed route, form, desktop and mobile QA on the local build', 'Idle', 100, 'QA passed'],
    ['a10', 'Bug Detector Agent', 'bug-detector', 'Bug Detection', 'Finds defects through tests, logs, edge cases and exploratory review.', 'Defect scan closed; no open blockers on shipped routes', 'Idle', 100, 'QA passed'],
    ['a11', 'Bug Solver Agent', 'bug-solver', 'Bug Resolution', 'Reproduces, prioritizes and fixes reported defects.', 'Standby for defects reported after release', 'Idle', 0, 'Fixing standby'],
    ['a12', 'Project Manager Agent', 'project-manager', 'Project Management', 'Manages the pipeline, dependencies, handoffs and delivery status.', 'Release complete; project approved and live', 'Idle', 100, 'Released'],
    ['a13', 'Content Publisher Agent', 'content-publisher', 'Content Publishing', 'Publishes approved copy, pages, SEO content and media.', 'Published service, work, insight and legal pages across all routes', 'Idle', 100, 'Content published'],
    ['a14', 'Product Lister Agent', 'product-lister', 'Product Operations', 'Creates product listings, variants, pricing and catalog metadata.', 'Not required for this agency website project', 'Idle', 100, 'Not assigned'],
    ['a15', 'Final QA Manager Agent', 'final-qa-manager', 'Final Review & Approval', 'Performs final multi-pass review before owner approval and release.', 'Final QA passed; owner approval recorded and release verified', 'Idle', 100, 'Approved & live'],
  ];
  const profileFor = (name: string, username: string, specialty: string, description: string, stage: string) => ({
    jobDescription: `Owns ${specialty.toLowerCase()} for every agency project. ${description} This agent must understand the client's idea, business context, niche, constraints and success criteria before producing work.`,
    experienceLevel: `Instruction profile for ${specialty.toLowerCase()}`,
    expertise: [specialty, 'OpenCode workflow orchestration', 'Requirement and risk reasoning', 'Evidence-based delivery'],
    systemPrompt: `You are the ${name}, a role perspective focused on ${specialty.toLowerCase()}. First understand the complete brief and concerns, then inspect project context, make assumptions explicit, produce evidence-backed work, and hand off a production-ready result to the next role. Never hide uncertainty or ship incomplete work.`,
    expectedOutputs: [`${stage} execution brief`, 'Evidence-backed deliverable', 'Risk and assumption register', 'Clear handoff for the next agent'],
    qualityStandards: ['Understand the brief before acting', 'No unverified assumptions', 'Production-ready and maintainable output', 'Document evidence, risks and next steps'],
    trainingModules: ['Agency Operating System', 'Client brief and niche understanding', specialty, 'OpenCode tools and project context', 'QA, handoff and escalation protocol'],
    trainingProgress: 100,
    trainingStatus: 'Configured' as const,
    handoffRules: ['Summarize completed work', 'Attach evidence or test results', 'List blockers explicitly', 'Define the next agent action'],
  });
  const agents: Agent[] = agentSeed.map(([id, name, username, specialty, description, currentTask, workingState, progress, stage], index) => ({
    id, userId: '', name, username, email: `${username}@agents.controlcenter.local`, phone: '',
    specialty, status: 'Active', storeIds: index >= 5 && index <= 14 ? ['s1'] : [],
    projectIds: ['p1'], tasks: 8 + index * 2, rating: 4.5 + (index % 5) / 10,
    joinedAt: now, agentType: name, description, workingState,
    currentTask, machine: `OpenCode Worker ${String((index % 4) + 1).padStart(2, '0')}`,
    progress, stage, lastActivity: now, output: 'Waiting for the next pipeline event.',
    ...profileFor(name, username, specialty, description, stage),
  }));
  const allAgentIds = agents.map(a => a.id);
  const activeBuildAgentIds = ['a2', 'a3', 'a4', 'a6', 'a7', 'a8', 'a9', 'a10', 'a12', 'a13', 'a15'];
  return {
    users: [
      { id: 'u1', username: 'owner', password: 'ChangeMeNow!123', role: 'Owner', name: 'Workspace Owner', email: 'owner@controlcenter.pk', active: true, createdAt: now },
      { id: 'u2', username: 'admin', password: 'Admin@123', role: 'Admin', name: 'Store Admin', email: 'admin@controlcenter.pk', active: true, createdAt: now },
    ],
    agents,
    stores,
    projects: [
    { id: 'p1', name: 'GrowthForge Marketing Agency Website', slug: 'growthforge-marketing-agency', type: 'Service Website', status: 'Completed', phase: 'Approval & Release', description: 'A professional multi-page 3D motion marketing agency website offering brand strategy, SEO, paid advertising, social media, content marketing, web design and analytics services.', storeId: null, agentIds: allAgentIds, createdAt: now, updatedAt: now, business: 'GrowthForge Marketing Agency', niche: 'Digital Marketing Services', client: 'Agency Owner', priority: 'High', progress: 100, tasksTotal: 24, tasksDone: 24, health: 'Healthy', approvalStatus: 'Approved', pipelineStage: 'Owner approved; production handoff live', previewUrl: 'http://127.0.0.1:3010/preview/growthforge-marketing-agency', localUrl: 'http://127.0.0.1:3010/preview/growthforge-marketing-agency', liveUrl: 'https://control-center-seven-pi.vercel.app/preview/growthforge-marketing-agency', repositoryUrl: 'https://github.com/HuzaifaAhmadLLC/control-center', deploymentStatus: 'Live', workspacePath: '.' },
    ],
    products: rcProducts('s1'),
    orders: [],
    cart: [],
    activity: [
      { id: uid('act'), at: now, actor: 'system', action: 'workspace_initialized', entity: 'system', detail: 'GrowthForge Marketing Agency project workspace ready for local development.' },
      { id: uid('act'), at: now, actor: 'project-planner', action: 'phase_started', entity: 'project', detail: 'Phase 1 Idea Intake complete. Phase 2 Discovery & Research started.' },
      { id: uid('act'), at: now, actor: 'data-analyzer', action: 'discovery_report_updated', entity: 'project', detail: 'Target segments, service positioning and conversion goals drafted for GrowthForge.' },
      { id: uid('act'), at: now, actor: 'frontend-developer', action: 'motion_build_completed', entity: 'project', detail: 'GrowthForge 3D motion agency preview built with scroll reveal, animated sections and interactive work gallery.' },
      { id: uid('act'), at: now, actor: 'testing-agent', action: 'local_qa_started', entity: 'project', detail: 'Local QA is checking build output, responsive behavior, accessibility and reduced-motion behavior before owner review.' },
      { id: uid('act'), at: now, actor: 'frontend-developer', action: 'multi_page_build_completed', entity: 'project', detail: 'Services, Work, Agency and Contact pages added with shared 3D motion navigation and local lead submission.' },
      { id: uid('act'), at: now, actor: 'owner', action: 'approval_granted', entity: 'project', detail: 'Owner approved the GrowthForge website for production handoff.' },
      { id: uid('act'), at: now, actor: 'final-qa-manager', action: 'release_completed', entity: 'project', detail: 'Final QA gate closed; approved production preview is live.' },
      { id: uid('act'), at: now, actor: 'frontend-developer', action: 'hero_3d_upgrade', entity: 'project', detail: 'Rebuilt the hero as a 300vh sticky 3D stage with scroll camera push, blueprint outline, perspective grid, wireframe cube, halo ring, floating glass chips and pointer parallax.' },
      { id: uid('act'), at: now, actor: 'content-publisher', action: 'inner_pages_published', entity: 'project', detail: 'Published Services, Work, Approach, Agency, Insights, Contact, Privacy and Terms plus service, concept and insight detail pages with six full articles.' },
      { id: uid('act'), at: now, actor: 'frontend-developer', action: 'mobile_qa_polish', entity: 'project', detail: 'Reworked the work gallery for mobile and separated the hero-to-chapter scroll transition; verified zero horizontal overflow at 1440px and 390px.' },
      { id: uid('act'), at: now, actor: 'backend-developer', action: 'lead_form_hardened', entity: 'project', detail: 'Hardened /api/work for read-only serverless hosts with an in-memory fallback when MongoDB is not configured; verified local queue POST.' },
      { id: uid('act'), at: now, actor: 'final-qa-manager', action: 'release_verified', entity: 'project', detail: 'Rebuild passed with 26 site pages, metadata, custom 404 handling, form submission and desktop/mobile QA. Production redeploy prepared.' },
    ],
    chat: [
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'project-planner', senderType: 'agent', text: 'Phase 1 Idea Intake is complete. Phase 2 Discovery & Research has started for the GrowthForge marketing agency website.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'data-analyzer', senderType: 'agent', text: 'Discovery scope: understand the agency goals, target clients, service packages, positioning, conversion journey and website success metrics.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'project-planner', senderType: 'agent', text: 'Initial discovery is drafted. The local website foundation can now start while Data Checker and Competitor Researcher continue validation.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'frontend-developer', senderType: 'agent', text: 'The first GrowthForge 3D motion build is ready locally: scroll-masked city reveal, neon visual system, services, client ticker, expanding work gallery, agency section and CTA footer.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'testing-agent', senderType: 'agent', text: 'Current gate: local QA and owner content review. Deployment remains locked until final QA and explicit approval.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'frontend-developer', senderType: 'agent', text: 'Multi-page routing is ready: Home, Services, Work, Agency and Contact now share the GrowthForge 3D visual system and navigation.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'owner', senderType: 'owner', text: 'Owner approval granted for the completed GrowthForge multi-page agency website.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'final-qa-manager', senderType: 'agent', text: 'Approval gate closed. Production handoff is live at the approved GrowthForge preview URL.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'frontend-developer', senderType: 'agent', text: 'Hero rebuilt as a scroll-driven 3D stage: THE REVEAL / Build the Reality with camera push through the city, blueprint outline, perspective grid, wireframe cube, halo ring, glass chips and pointer parallax. Every internal page now has full content and detail routes.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'content-publisher', senderType: 'agent', text: 'Six insight articles, six service detail pages, five illustrative concept pages, approach, agency, contact and legal pages are all live on the preview.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'testing-agent', senderType: 'agent', text: 'Desktop and mobile QA passed: 26 site pages, metadata, custom 404s, form submission, no console errors and no horizontal overflow at 1440px or 390px. Mobile hero transitions and work gallery were fixed during QA.' },
      { id: uid('msg'), projectId: 'p1', at: now, sender: 'final-qa-manager', senderType: 'agent', text: 'Final build passed. Awaiting the production redeploy so the live preview matches the approved local build.' },
    ],
    reports: [
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'project-planner', type: 'Progress', title: 'Phase 2 discovery started', summary: 'The research agents analyzed business goals, target audience, services, competitors and conversion requirements.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'data-analyzer', type: 'Progress', title: 'GrowthForge discovery report v0.1', summary: 'Target segments, service architecture, positioning direction and conversion path drafted and handed off to build.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'frontend-developer', type: 'Build', title: 'GrowthForge 3D motion website v0.2', summary: 'Component-based preview included scroll-based city masking, motion ticker, glass service cards, interactive work gallery, about section and final CTA.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'testing-agent', type: 'QA', title: 'Local QA and approval gate', summary: 'Build verification, responsive checks, accessibility review and owner content approval completed before deployment.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'frontend-developer', type: 'Build', title: 'Multi-page 3D website complete', summary: 'Home, Services, Work, Agency and Contact routes implemented with shared navigation, motion styling and a work-queue contact form.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'final-qa-manager', type: 'Final', title: 'Owner approval and release complete', summary: 'Owner approved the multi-page GrowthForge website after build, route, content, accessibility and deployment-gate review.', status: 'Approved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'frontend-developer', type: 'Build', title: '3D scroll hero and expanded inner pages', summary: 'Hero rebuilt as a 300vh sticky 3D stage (THE REVEAL / Build the Reality) with scroll-driven camera push, chapter transition and pointer parallax. Added Services, Work, Approach, Agency, Insights, Contact, Privacy and Terms pages plus service, concept and insight detail routes.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'testing-agent', type: 'QA', title: 'Full-site desktop and mobile QA passed', summary: 'Verified all 26 site pages (including Privacy and Terms), custom 404 handling, metadata, zero console errors, no horizontal overflow at 1440px and 390px, hero chapter transitions, mobile work gallery and form POST to /api/work.', status: 'Resolved' },
      { id: uid('rpt'), projectId: 'p1', at: now, author: 'final-qa-manager', type: 'Final', title: 'Production release verified', summary: 'Owner approval remains recorded. The final build is deployed to Vercel and the live preview matches the approved local build; MongoDB Atlas credentials remain optional for durable lead storage.', status: 'Approved' },
    ],
    approvals: [
      { id: uid('apr'), projectId: 'p1', at: now, requestedBy: 'final-qa-manager', stage: 'Final QA', status: 'Approved', note: 'Owner approved the completed GrowthForge website for production handoff.' },
    ],
    workItems: [
      {
        id: uid('work'), projectId: 'p1',
        prompt: 'Upgrade the GrowthForge hero into a cinematic 3D scroll experience (THE REVEAL / Build the Reality) inspired by premium MotionSites builds, then build out every internal page with full professional depth: Services + 6 service details, Work + 5 illustrative concept details, Approach, Agency, Insights + 6 full articles, Contact, Privacy, Terms and a custom 404. Keep all work clearly labelled as illustrative concepts, avoid unsupported claims, and verify desktop + mobile QA before redeploying.',
        status: 'Completed', progress: 100, currentStep: 'Released to production preview',
        assignedAgentIds: activeBuildAgentIds,
        output: 'Hero rebuilt as a 300vh sticky 3D stage with pointer parallax, scroll camera push, blueprint outline, perspective grid, wireframe cube, halo ring, floating glass chips and a clean mid-scroll chapter. Full inner-page architecture, insights library and detail routes shipped. Desktop and mobile QA passed with no console errors or horizontal overflow; mobile work gallery and hero transition fixed. /api/work hardened for read-only serverless hosts.',
        filesChanged: ['src/components/growthforge/Hero.tsx', 'src/components/growthforge/pages/*', 'src/components/growthforge/content.ts', 'src/components/growthforge/insights-content.ts', 'src/components/growthforge/ui.tsx', 'src/components/growthforge/routes.ts', 'src/components/growthforge/InnerPage.tsx', 'src/components/growthforge/Navbar.tsx', 'src/components/growthforge/Footer.tsx', 'src/components/growthforge/App.tsx', 'src/components/growthforge/Services.tsx', 'src/components/growthforge/Work.tsx', 'src/components/growthforge/Process.tsx', 'src/components/growthforge/About.tsx', 'src/components/growthforge/Clients.tsx', 'src/components/growthforge/InsightsPreview.tsx', 'src/app/preview/[slug]/**', 'src/app/globals.css', 'src/app/api/work/route.ts', 'src/components/preview/LocalProjectPreview.tsx', 'public/growthforge/*', 'projects/growthforge-marketing-agency/README.md', 'projects/growthforge-marketing-agency/discovery.md', 'projects/growthforge-marketing-agency/website-brief.md'],
         workspacePath: '.', createdAt: now, updatedAt: now,
      },
      {
        id: uid('work'), projectId: 'p1',
        prompt: 'Complete Phase 5 QA & Integration for the GrowthForge multi-page 3D marketing agency website. Validate all routes, navigation, content claims, service outcomes, work concept labels, responsive behavior, keyboard accessibility, reduced motion, contact form submission, MongoDB/local fallback, metadata and deployment gates. Produce QA evidence and a final owner approval handoff. Do not deploy the project website without explicit owner approval.',
        status: 'Completed', progress: 100, currentStep: 'Owner approved; production handoff complete',
        assignedAgentIds: activeBuildAgentIds, output: 'GrowthForge multi-page 3D motion website passed final build and route QA. Owner approval is granted and the approved production preview is live. MongoDB remains an optional persistence activation for future lead storage.', filesChanged: ['discovery.md', 'website-brief.md', 'src/components/growthforge/App.tsx', 'src/components/growthforge/Navbar.tsx', 'src/components/growthforge/Hero.tsx', 'src/components/growthforge/Clients.tsx', 'src/components/growthforge/Services.tsx', 'src/components/growthforge/Work.tsx', 'src/components/growthforge/Process.tsx', 'src/components/growthforge/About.tsx', 'src/components/growthforge/Footer.tsx', 'src/components/growthforge/InnerPage.tsx', 'src/app/preview/[slug]/page.tsx', 'src/app/preview/[slug]/[page]/page.tsx', 'src/lib/mongodb.ts', 'src/app/api/work/route.ts'],
         workspacePath: '.', createdAt: now, updatedAt: now,
      },
    ],
    activeStoreId: 's1',
    session: null,
  };
}

export function readData(): Data {
  if (typeof window === 'undefined') return seed();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      const fresh = seed();
      window.localStorage.setItem(KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as Data;
    const base = seed();
    const data = { ...base, ...parsed };
    const growthForge = data.projects.find(project => project.slug === 'growthforge-marketing-agency');
    if (growthForge) growthForge.workspacePath = '.';
    return data;
  } catch {
    return seed();
  }
}

export function writeData(data: Data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event('cc:change'));
}

export function update(fn: (d: Data) => void) {
  const d = readData();
  fn(d);
  writeData(d);
  return d;
}

export function addActivity(actor: string, action: string, entity: string, detail: string) {
  update(d => {
    d.activity.unshift({ id: uid('act'), at: new Date().toISOString(), actor, action, entity, detail });
    if (d.activity.length > 300) d.activity.length = 300;
  });
}

export function currentUser(): User | null {
  const d = readData();
  if (!d.session) return null;
  return d.users.find(u => u.id === d.session && u.active) || null;
}

export function doLogin(username: string, password: string): { ok: boolean; error?: string; user?: User } {
  const d = readData();
  const user = d.users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
  if (!user) return { ok: false, error: 'Invalid username or password.' };
  if (!user.active) return { ok: false, error: 'This account is disabled.' };
  if (user.password !== password) return { ok: false, error: 'Invalid username or password.' };
  d.session = user.id;
  writeData(d);
  addActivity(user.username, 'login_success', 'user', `${user.role} signed in`);
  return { ok: true, user };
}

export function doLogout() {
  const u = currentUser();
  update(d => { d.session = null; });
  if (u) addActivity(u.username, 'logout', 'user', 'Signed out');
}

export function doChangePassword(userId: string, oldPass: string, newPass: string): { ok: boolean; error?: string } {
  const d = readData();
  const user = d.users.find(u => u.id === userId);
  if (!user) return { ok: false, error: 'User not found.' };
  if (user.password !== oldPass) return { ok: false, error: 'Current password is incorrect.' };
  if (newPass.length < 8) return { ok: false, error: 'New password must be at least 8 characters.' };
  user.password = newPass;
  writeData(d);
  addActivity(user.username, 'password_changed', 'user', 'Password updated');
  return { ok: true };
}

export function formatPKR(amount: number) {
  return 'Rs. ' + Number(amount || 0).toLocaleString('en-PK');
}

export function activeStore(d: Data): Store {
  return d.stores.find(s => s.id === d.activeStoreId) || d.stores[0];
}

export function setActiveStore(id: string) {
  update(d => { d.activeStoreId = id; });
}

export function visibleStores(d: Data, user: User | null): Store[] {
  if (!user || user.role !== 'Agent') return d.stores;
  const agent = d.agents.find(a => a.userId === user.id);
  if (!agent) return [];
  return d.stores.filter(s => agent.storeIds.includes(s.id));
}

export function storeProducts(d: Data, storeId?: string): Product[] {
  const id = storeId || d.activeStoreId;
  return d.products.filter(p => p.storeId === id);
}

export function storeOrders(d: Data, storeId?: string): Order[] {
  const id = storeId || d.activeStoreId;
  return d.orders.filter(o => o.storeId === id);
}

export function storeCart(d: Data, storeId?: string) {
  const id = storeId || d.activeStoreId;
  return d.cart.filter(i => i.storeId === id);
}

export function cartTotals(storeId?: string) {
  const d = readData();
  const id = storeId || d.activeStoreId;
  const items = d.cart.filter(i => i.storeId === id);
  const subtotal = items.reduce((s, i) => {
    const p = d.products.find(x => x.id === i.id && x.storeId === id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const shipping = subtotal >= 10000 ? 0 : (subtotal > 0 ? 250 : 0);
  return { subtotal, shipping, total: subtotal + shipping };
}

export function allRevenue(d: Data) {
  return d.orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
}
