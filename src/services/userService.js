import api from './api';

// Mock data for development
const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1-555-0123',
    role: 'seeker',
    status: 'active',
    location: 'New York, NY',
    experience: 'mid',
    skills: ['JavaScript', 'React', 'Node.js'],
    joinedDate: '2024-01-15',
    lastActive: '2024-01-20'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@techcorp.com',
    phone: '+1-555-0124',
    role: 'employer',
    status: 'active',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    joinedDate: '2024-01-10',
    lastActive: '2024-01-20'
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@jobportal.com',
    phone: '+1-555-0125',
    role: 'admin',
    status: 'active',
    joinedDate: '2024-01-01',
    lastActive: '2024-01-20'
  }
];

const mockProfile = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@email.com',
  phone: '+1-555-0123',
  location: 'New York, NY',
  experience: 'mid',
  skills: ['JavaScript', 'React', 'Node.js', 'Python'],
  education: 'Bachelor of Computer Science, University of Technology',
  summary: 'Experienced full-stack developer with 5+ years of experience in modern web technologies.',
  resume: null
};

// User Service Functions
export const userService = {
  // Authentication
  async login(credentials) {
    const payload = { email: credentials.email, password: credentials.password };
    const { data } = await api.post('/users/login', payload);
    if (data?.token && data?.user) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  async register(userData) {
    const payload = {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: (userData.role || 'SEEKER').toString().toUpperCase(),
    };
    const { data } = await api.post('/users/register', payload);
    return data;
  },

  async logout() {
    try {
      // In real implementation, this would call the backend API
      // await api.post('/auth/logout');
      
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } catch (error) {
      throw error;
    }
  },

  // Profile Management
  async getProfile(userId) {
    const id = userId ?? (JSON.parse(localStorage.getItem('user') || '{}').id);
    if (!id) throw new Error('No user is logged in');
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  async updateProfile(profileData) {
    const id = JSON.parse(localStorage.getItem('user') || '{}').id;
    if (!id) throw new Error('No user is logged in');
    const { data } = await api.put(`/users/${id}`, profileData);
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        localStorage.setItem('user', JSON.stringify({ ...u, ...data }));
      }
    } catch (_) {}
    return data;
  },

  // Admin Functions
  async getAllUsers() {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.get('/admin/users');
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockUsers;
    } catch (error) {
      throw error;
    }
  },

  async getRecentUsers() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockUsers.slice(0, 5);
    } catch (error) {
      throw error;
    }
  },

  async updateUserStatus(userId, status) {
    try {
      // In real implementation, this would call the backend API
      // const response = await api.put(`/admin/users/${userId}/status`, { status });
      // return response.data;
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        user.status = status;
      }
      return user;
    } catch (error) {
      throw error;
    }
  },

  async updateUserRole(userId, role) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        user.role = role;
      }
      return user;
    } catch (error) {
      throw error;
    }
  },

  async deleteUser(userId) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const index = mockUsers.findIndex(u => u.id === userId);
      if (index !== -1) {
        mockUsers.splice(index, 1);
      }
      return true;
    } catch (error) {
      throw error;
    }
  },

  async bulkUpdateUsers(userIds, action) {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      userIds.forEach(userId => {
        const user = mockUsers.find(u => u.id === userId);
        if (user) {
          switch (action) {
            case 'activate':
              user.status = 'active';
              break;
            case 'deactivate':
              user.status = 'inactive';
              break;
            case 'delete':
              const index = mockUsers.findIndex(u => u.id === userId);
              if (index !== -1) {
                mockUsers.splice(index, 1);
              }
              break;
          }
        }
      });
      return true;
    } catch (error) {
      throw error;
    }
  },

  // Statistics
  async getAdminStats() {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        totalUsers: mockUsers.length,
        totalJobs: 25,
        totalApplications: 150,
        activeUsers: mockUsers.filter(u => u.status === 'active').length
      };
    } catch (error) {
      throw error;
    }
  },

  async getUserStats(period = '30days') {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        totalUsers: mockUsers.length,
        newUsers: 5,
        activeUsers: mockUsers.filter(u => u.status === 'active').length,
        seekers: mockUsers.filter(u => u.role === 'seeker').length,
        employers: mockUsers.filter(u => u.role === 'employer').length,
        admins: mockUsers.filter(u => u.role === 'admin').length,
        retentionRate: 0.85,
        peakDay: '2024-01-15',
        peakUsers: 12,
        topLocations: [
          { name: 'New York, NY', count: 8 },
          { name: 'San Francisco, CA', count: 6 },
          { name: 'Los Angeles, CA', count: 4 }
        ]
      };
    } catch (error) {
      throw error;
    }
  },

  async getSystemStats(period = '30days') {
    try {
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return {
        avgResponseTime: 150,
        uptime: 0.999,
        errorRate: 0.001,
        totalRecords: 10000,
        databaseSize: '2.5 GB',
        queryPerformance: 'Good'
      };
    } catch (error) {
      throw error;
    }
  }
};

export default userService;
