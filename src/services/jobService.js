import api from './api';

// Mock data for development
const mockJobs = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'full-time',
    experience: 'senior',
    salary: '$120,000 - $160,000',
    description: 'We are looking for a Senior Software Engineer to join our growing team. You will be responsible for designing and implementing scalable web applications using modern technologies.',
    requirements: [
      '5+ years of software development experience',
      'Strong proficiency in JavaScript, React, and Node.js',
      'Experience with cloud platforms (AWS, Azure, or GCP)',
      'Knowledge of database design and optimization',
      'Excellent problem-solving and communication skills'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'AWS', 'PostgreSQL'],
    benefits: 'Health insurance, 401k matching, flexible work hours, remote work options',
    postedDate: '2024-01-18',
    applicationDeadline: '2024-02-18',
    status: 'active',
    applicationCount: 25,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'full-time',
    experience: 'mid',
    salary: '$80,000 - $100,000',
    description: 'Join our dynamic startup team as a Frontend Developer. You will work on building beautiful and responsive user interfaces for our innovative products.',
    requirements: [
      '3+ years of frontend development experience',
      'Proficiency in React, TypeScript, and CSS',
      'Experience with state management libraries (Redux, Zustand)',
      'Knowledge of testing frameworks (Jest, React Testing Library)',
      'Strong attention to detail and user experience'
    ],
    skills: ['React', 'TypeScript', 'CSS', 'Redux', 'Jest'],
    benefits: 'Competitive salary, equity options, unlimited PTO, learning budget',
    postedDate: '2024-01-17',
    applicationDeadline: '2024-02-17',
    status: 'active',
    applicationCount: 18,
    isRemote: true,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'New York, NY',
    type: 'contract',
    experience: 'mid',
    salary: '$70 - $90 per hour',
    description: 'We need a skilled Backend Developer to work on our data processing pipeline. This is a 6-month contract position with potential for extension.',
    requirements: [
      '4+ years of backend development experience',
      'Strong knowledge of Python and Django/FastAPI',
      'Experience with databases (PostgreSQL, MongoDB)',
      'Knowledge of containerization (Docker, Kubernetes)',
      'Experience with data processing and ETL pipelines'
    ],
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Kubernetes'],
    benefits: 'Competitive hourly rate, flexible schedule, remote work options',
    postedDate: '2024-01-16',
    applicationDeadline: '2024-02-16',
    status: 'active',
    applicationCount: 12,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Austin, TX',
    type: 'full-time',
    experience: 'senior',
    salary: '$110,000 - $140,000',
    description: 'We are seeking a DevOps Engineer to help us scale our infrastructure and improve our deployment processes.',
    requirements: [
      '5+ years of DevOps experience',
      'Strong knowledge of AWS services',
      'Experience with Infrastructure as Code (Terraform, CloudFormation)',
      'Knowledge of CI/CD pipelines and automation',
      'Experience with monitoring and logging tools'
    ],
    skills: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins'],
    benefits: 'Health insurance, 401k, stock options, professional development',
    postedDate: '2024-01-15',
    applicationDeadline: '2024-02-15',
    status: 'paused',
    applicationCount: 8,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  },
  {
    id: 5,
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    location: 'Los Angeles, CA',
    type: 'part-time',
    experience: 'mid',
    salary: '$50,000 - $70,000',
    description: 'Join our creative team as a UI/UX Designer. You will be responsible for creating intuitive and engaging user experiences for our digital products.',
    requirements: [
      '3+ years of UI/UX design experience',
      'Proficiency in design tools (Figma, Sketch, Adobe Creative Suite)',
      'Strong portfolio showcasing user-centered design',
      'Knowledge of design systems and accessibility',
      'Experience with user research and testing'
    ],
    skills: ['Figma', 'Sketch', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
    benefits: 'Flexible schedule, creative freedom, team collaboration',
    postedDate: '2024-01-14',
    applicationDeadline: '2024-02-14',
    status: 'active',
    applicationCount: 15,
    isRemote: false,
    employerId: 2,
    employerName: 'Jane Smith',
    employerEmail: 'jane.smith@techcorp.com'
  }
];

// Job Service Functions
export const jobService = {
  // Get all jobs
  async getAllJobs() {
    const { data } = await api.get('/jobs');
    return data;
  },

  // Get featured jobs for homepage
  async getFeaturedJobs() {
    const { data } = await api.get('/jobs');
    return Array.isArray(data) ? data.slice(0, 3) : [];
  },

  // Get jobs by employer
  async getEmployerJobs() {
    const { data } = await api.get('/jobs');
    return data;
  },

  // Get recent jobs for admin
  async getRecentJobs() {
    const { data } = await api.get('/jobs');
    return Array.isArray(data) ? data.slice(0, 5) : [];
  },

  // Get all jobs for admin
  async getAllJobsForAdmin() {
    const { data } = await api.get('/jobs');
    return data;
  },

  // Create new job
  async createJob(jobData) {
    const { data } = await api.post('/jobs', jobData);
    return data;
  },

  // Update job
  async updateJob(jobId, jobData) {
    const { data } = await api.put(`/jobs/${jobId}`, jobData);
    return data;
  },

  // Update job status
  async updateJobStatus(jobId, status) {
    const { data } = await api.put(`/jobs/${jobId}`, { status });
    return data;
  },

  // Approve job
  async approveJob(jobId) {
    const { data } = await api.put(`/jobs/${jobId}`, { status: 'active' });
    return data;
  },
  
  // Reject job
  async rejectJob(jobId) {
    const { data } = await api.put(`/jobs/${jobId}`, { status: 'rejected' });
    return data;
  },

  // Delete job
  async deleteJob(jobId) {
    await api.delete(`/jobs/${jobId}`);
    return true;
  },

  // Bulk update jobs
  async bulkUpdateJobs() {
    throw new Error('bulkUpdateJobs not implemented against backend');
  },

  // Get dashboard stats
  async getDashboardStats() {
    const { data } = await api.get('/jobs');
    const all = Array.isArray(data) ? data : [];
    return {
      totalJobs: all.length,
      activeJobs: all.filter(j => j.status === 'active').length,
      totalApplications: 0,
      newApplications: 0,
    };
  },

  // Get job statistics
  async getJobStats() {
    const { data } = await api.get('/jobs');
    const all = Array.isArray(data) ? data : [];
    return {
      totalJobs: all.length,
      newJobs: 0,
      activeJobs: all.filter(j => j.status === 'active').length,
      pausedJobs: all.filter(j => j.status === 'paused').length,
      closedJobs: all.filter(j => j.status === 'closed').length,
      avgApplicationsPerJob: 0,
      popularJobType: null,
      avgTimeToFill: 0,
      mostActiveDay: null,
      topIndustries: [],
      topCompanies: [],
    };
  }
};

export default jobService;
