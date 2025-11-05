# Cleaning Hustle Coach - Backend Development Contracts

## API Endpoints Required

### Authentication
- `POST /api/auth/signup` - User registration with 14-day trial
- `POST /api/auth/signin` - User login
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/subscription` - Update subscription plan

### Coaching Tips (Personal Knowledge Base)
- `GET /api/coaching/tips` - Get user's personal tips
- `POST /api/coaching/tips` - Create new tip
- `PUT /api/coaching/tips/:id` - Update tip
- `DELETE /api/coaching/tips/:id` - Delete tip

### Coaching Websites
- `GET /api/coaching/websites` - Get helpful websites
- `POST /api/coaching/websites` - Add website
- `PUT /api/coaching/websites/:id` - Update website
- `DELETE /api/coaching/websites/:id` - Delete website

### Client Questions
- `GET /api/coaching/questions` - Get estimation questions
- `POST /api/coaching/questions` - Add question
- `PUT /api/coaching/questions/:id` - Update question
- `DELETE /api/coaching/questions/:id` - Delete question

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create new client
- `GET /api/clients/:id` - Get client details
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client

### Estimates
- `GET /api/estimates` - Get all estimates
- `POST /api/estimates` - Create new estimate
- `GET /api/estimates/:id` - Get estimate details
- `PUT /api/estimates/:id` - Update estimate
- `DELETE /api/estimates/:id` - Delete estimate

### Invoices
- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create new invoice
- `GET /api/invoices/:id` - Get invoice details
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice

### Schedule
- `GET /api/schedule` - Get scheduled jobs
- `POST /api/schedule` - Create scheduled job
- `PUT /api/schedule/:id` - Update scheduled job
- `DELETE /api/schedule/:id` - Delete scheduled job

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Tips (Client Gratuities)
- `GET /api/tips` - Get tip records
- `POST /api/tips` - Record new tip
- `PUT /api/tips/:id` - Update tip record
- `DELETE /api/tips/:id` - Delete tip record

### Goals
- `GET /api/goals` - Get business goals
- `POST /api/goals` - Create new goal
- `PUT /api/goals/:id` - Update goal
- `DELETE /api/goals/:id` - Delete goal

## Database Models Required

### User
```python
- id: str (UUID)
- name: str
- email: str (unique)
- password: str (hashed)
- business_name: str
- subscription: str (free_trial, bronze, silver, gold, platinum)
- trial_ends_at: datetime
- joined_at: datetime
- created_at: datetime
- updated_at: datetime
```

### CoachingTip
```python
- id: str (UUID)
- user_id: str (FK to User)
- title: str
- category: str
- type: str
- content: str
- created_at: datetime
- updated_at: datetime
```

### CoachingWebsite
```python
- id: str (UUID)
- user_id: str (FK to User)
- name: str
- url: str
- description: str
- category: str
- created_at: datetime
- updated_at: datetime
```

### ClientQuestion
```python
- id: str (UUID)
- user_id: str (FK to User)
- question: str
- category: str
- importance: str
- note: str
- created_at: datetime
- updated_at: datetime
```

### Client
```python
- id: str (UUID)
- user_id: str (FK to User)
- name: str
- email: str (optional)
- phone: str (optional)
- address: str
- frequency: str
- rate: float
- next_clean: datetime
- created_at: datetime
- updated_at: datetime
```

### Estimate
```python
- id: str (UUID)
- user_id: str (FK to User)
- client_name: str
- address: str
- services: list[str]
- estimated_hours: float
- estimated_cost: float
- status: str (pending, accepted, rejected)
- created_at: datetime
- valid_until: datetime
- updated_at: datetime
```

### Invoice
```python
- id: str (UUID)
- user_id: str (FK to User)
- invoice_number: str
- client_name: str
- amount: float
- status: str (pending, paid, overdue)
- due_date: datetime
- paid_date: datetime (optional)
- services: list[str]
- payment_method: str
- created_at: datetime
- updated_at: datetime
```

### ScheduledJob
```python
- id: str (UUID)
- user_id: str (FK to User)
- client_name: str
- address: str
- date: datetime
- time: str
- duration: int
- assigned_employee: str
- services: list[str]
- status: str
- created_at: datetime
- updated_at: datetime
```

### Employee
```python
- id: str (UUID)
- user_id: str (FK to User)
- name: str
- email: str
- role: str
- permissions: list[str]
- hourly_rate: float
- phone: str
- hire_date: datetime
- status: str
- created_at: datetime
- updated_at: datetime
```

### Tip
```python
- id: str (UUID)
- user_id: str (FK to User)
- client_name: str
- employee_name: str
- amount: float
- date: datetime
- note: str (optional)
- created_at: datetime
- updated_at: datetime
```

### Goal
```python
- id: str (UUID)
- user_id: str (FK to User)
- title: str
- target: float
- current: float
- deadline: datetime
- category: str
- created_at: datetime
- updated_at: datetime
```

## Frontend Integration Plan

1. **Remove mock data imports** from all components
2. **Create API service layer** for HTTP requests
3. **Add loading states** and error handling
4. **Update components** to use real API data
5. **Add authentication context** for user session management
6. **Implement subscription checks** for premium features

## Implementation Priority

1. Authentication & User Management
2. Coaching Tips, Websites, Questions
3. Clients & Estimates 
4. Invoices & Schedule
5. Employees & Tips tracking
6. Goals & Analytics

## Mock Data to Replace

Currently mocked in frontend:
- `mockUser` - Replace with authenticated user API
- `mockCoachingTips` - Replace with personal tips API  
- `mockClients` - Replace with clients API
- `mockEstimates` - Replace with estimates API
- `mockInvoices` - Replace with invoices API
- `mockSchedule` - Replace with schedule API
- `mockEmployees` - Replace with employees API
- `mockUserTips` - Replace with tips API
- `mockGoals` - Replace with goals API
- `mockPricingPlans` - Keep as static data (subscription tiers)