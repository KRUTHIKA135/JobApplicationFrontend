import api from './api';

// Mock data for development
const mockApplications = [
  {
    id: 1,
    jobId: 1,
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'applied',
    appliedDate: '2024-01-19',
    experience: '5 years',
    skills: ['JavaScript', 'React', 'Node.js', 'AWS'],
    coverLetter: 'I am excited to apply for the Senior Software Engineer position at TechCorp. With my 5+ years of experience in full-stack development, I believe I would be a great fit for your team.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: '',
    salary: '$120,000 - $160,000',
    jobType: 'full-time'
  },
  {
    id: 2,
    jobId: 2,
    jobTitle: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'under_review',
    appliedDate: '2024-01-18',
    experience: '5 years',
    skills: ['React', 'TypeScript', 'CSS', 'Redux'],
    coverLetter: 'I am very interested in the Frontend Developer position at StartupXYZ. I have extensive experience with React and TypeScript, and I am excited about the opportunity to work remotely.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: 'Strong technical background, good communication skills',
    salary: '$80,000 - $100,000',
    jobType: 'full-time'
  },
  {
    id: 3,
    jobId: 3,
    jobTitle: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'New York, NY',
    candidateId: 1,
    candidateName: 'John Doe',
    candidateEmail: 'john.doe@email.com',
    candidatePhone: '+1-555-0123',
    status: 'interview',
    appliedDate: '2024-01-17',
    experience: '5 years',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    coverLetter: 'I am applying for the Backend Developer position at DataFlow Systems. My experience with Python and data processing makes me a strong candidate for this role.',
    resume: {
      name: 'John_Doe_Resume.pdf',
      url: '/resumes/john_doe_resume.pdf',
      size: 1024000
    },
    notes: 'Scheduled for technical interview next week',
    salary: '$70 - $90 per hour',
    jobType: 'contract'
  },
  {
    id: 4,
    jobId: 1,
    jobTitle: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    candidateId: 4,
    candidateName: 'Alice Johnson',
    candidateEmail: 'alice.johnson@email.com',
    candidatePhone: '+1-555-0126',
    status: 'accepted',
    appliedDate: '2024-01-16',
    experience: '7 years',
    skills: ['JavaScript', 'React', 'Node.js', 'AWS', 'MongoDB'],
    coverLetter: 'I am thrilled to apply for the Senior Software Engineer position. With my 7 years of experience and strong background in modern web technologies, I am confident I can contribute significantly to your team.',
    resume: {
      name: 'Alice_Johnson_Resume.pdf',
      url: '/resumes/alice_johnson_resume.pdf',
      size: 1200000
    },
    notes: 'Excellent candidate, offered position',
    salary: '$120,000 - $160,000',
    jobType: 'full-time'
  },
  {
    id: 5,
    jobId: 2,
    jobTitle: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    candidateId: 5,
    candidateName: 'Bob Wilson',
    candidateEmail: 'bob.wilson@email.com',
    candidatePhone: '+1-555-0127',
    status: 'rejected',
    appliedDate: '2024-01-15',
    experience: '2 years',
    skills: ['HTML', 'CSS', 'JavaScript'],
    coverLetter: 'I am applying for the Frontend Developer position. While I am relatively new to React, I am eager to learn and grow in this role.',
    resume: {
      name: 'Bob_Wilson_Resume.pdf',
      url: '/resumes/bob_wilson_resume.pdf',
      size: 800000
    },
    notes: 'Not enough React experience for this role',
    salary: '$80,000 - $100,000',
    jobType: 'full-time'
  }
];

// Application Service Functions
export const applicationService = {
  // Get user applications
  async getUserApplications(seekerId) {
    const id = seekerId ?? (JSON.parse(localStorage.getItem('user') || '{}').id);
    if (!id) throw new Error('No user is logged in');
    const { data } = await api.get(`/applications/seeker/${id}`);
    return data;
  },

  // Get employer applications
  async getEmployerApplications(employerId) {
    const id = employerId ?? (JSON.parse(localStorage.getItem('user') || '{}').id);
    if (!id) throw new Error('No user is logged in');
    const { data } = await api.get(`/applications/employer/${id}`);
    return data;
  },

  // Get recent applications for admin
  async getRecentApplications(seekerId) {
    const list = await this.getUserApplications(seekerId);
    return Array.isArray(list) ? list.slice(0, 5) : [];
  },

  // Get employer jobs for applications
  async getEmployerJobs() {
    return [];
  },

  // Apply for job
  async applyForJob(jobId, applicationData) {
    const seekerId = (JSON.parse(localStorage.getItem('user') || '{}').id);
    if (!seekerId) throw new Error('No user is logged in');
    const payload = { ...applicationData, jobId, seekerId };
    const { data } = await api.post('/applications', payload);
    return data;
  },

  // Update application status
  async updateApplicationStatus(applicationId, status) {
    const { data } = await api.put(`/applications/${applicationId}/status`, null, { params: { status } });
    return data;
  },

  // Withdraw application
  async withdrawApplication() {
    throw new Error('withdrawApplication not implemented against backend');
  },

  // Get application statistics
  async getApplicationStats(seekerId) {
    const list = await this.getUserApplications(seekerId);
    const totalApplications = Array.isArray(list) ? list.length : 0;
    const count = s => (Array.isArray(list) ? list.filter(a => a.status === s).length : 0);
    const accepted = count('accepted');
    const interview = count('interview');
    return {
      totalApplications,
      newApplications: 0,
      applied: count('applied'),
      underReview: count('under_review'),
      interview,
      accepted,
      rejected: count('rejected'),
      conversionRate: totalApplications ? accepted / totalApplications : 0,
      interviewRate: totalApplications ? interview / totalApplications : 0,
      hireRate: totalApplications ? accepted / totalApplications : 0,
      avgApplicationsPerJob: 0
    };
  }
};

export default applicationService;
