export const casePath = '#/projects/ai-career-hub'
export const repositoryUrl = 'https://github.com/Tarunika21/AICareerHub'

export const screenshots = [
  { src: '/images/aicareerhub/dashboard.png', title: 'Dashboard', description: 'A central workspace with job-tracking statistics and access to career management features.' },
  { src: '/images/aicareerhub/jobTracker-add.png', title: 'Add application', description: 'Capture role, company, location, status, URL and application details through a structured form.' },
  { src: '/images/aicareerhub/jobTrcker-appManagement.png', title: 'Job tracker', description: 'Search, filter, update and delete tracked applications using a dedicated Angular service.' },
  { src: '/images/aicareerhub/resume.png', title: 'Resume library', description: 'Manage multiple resumes; each resume holds its own structured content.' },
  { src: '/images/aicareerhub/resume-preview.png', title: 'Resume preview', description: 'Review the assembled resume, including experience, education and projects.' },
  { src: '/images/aicareerhub/careerProfile.png', title: 'Career profile', description: 'Maintain career details separately from authentication identity, including the target role.' },
]

export const layers = [
  { name: 'Angular 20', detail: 'Standalone components, route guards, feature services and forms. The client calls the API through a relative /api base in production.', tag: 'Client' },
  { name: 'HTTP pipeline', detail: 'ASP.NET Core middleware handles exceptions, JWT authentication and authorization before routing protected requests to controllers.', tag: 'Middleware' },
  { name: 'Controllers', detail: 'Own HTTP routes, DTO validation and response status codes; delegate application logic to services.', tag: 'API boundary' },
  { name: 'Services', detail: 'Implement business rules, password verification, user-scoped workflows and DTO mapping. Interfaces are wired using dependency injection.', tag: 'Business logic' },
  { name: 'Repositories', detail: 'Encapsulate database access using EF Core. Services depend on interfaces rather than instantiating persistence dependencies.', tag: 'Data access' },
  { name: 'EF Core / PostgreSQL', detail: 'ApplicationDbContext tracks entity changes; Npgsql handles PostgreSQL access. Versioned migrations manage changes to the database schema.', tag: 'Persistence' },
]

export const entities = [
  { name: 'User', fields: ['Id · GUID / PK', 'Email · unique index', 'FirstName, LastName', 'PasswordHash', 'CreatedAt'], detail: 'Authentication identity. A database unique index protects against duplicate email addresses; the password hash is never returned through the UserDto.' },
  { name: 'CareerProfile', fields: ['User relationship', 'Target role', 'Career details'], detail: 'Separated from User in a one-to-one relationship. The Resume Builder reads the target role when preparing suggestions.' },
  { name: 'Resume', fields: ['User relationship', 'Title', 'Skills', 'Professional summary'], detail: 'A user can manage multiple resumes. The parent is saved before structured experience, education and project entries can be attached.' },
  { name: 'JobApplication', fields: ['User-owned record', 'Company, job title', 'Status, applied date', 'Location, URL, notes'], detail: 'Job application records support create, update, delete, search and status filtering.' },
  { name: 'ResumeExperience', fields: ['Resume relationship', 'Work experience'], detail: 'Experience entries are managed independently so a resume can contain multiple roles.' },
  { name: 'ResumeEducation', fields: ['Resume relationship', 'Education details'], detail: 'Education is modeled as separate repeatable records rather than one wide resume row.' },
  { name: 'ResumeProject', fields: ['Resume relationship', 'Name, description', 'Technologies, project URL'], detail: 'Project entries maintain structured content and support an optional project URL.' },
]

export const endpoints = [
  { method: 'POST', path: '/api/auth/register', auth: 'Public', purpose: 'Create an account', detail: 'Validates the registration DTO, normalizes the email, checks duplicates, hashes the password and persists a user. Returned 201 Created during AWS smoke testing.', example: '{\n  "firstName": "Alex",\n  "lastName": "Rao",\n  "email": "alex@example.com",\n  "password": "<example-password>"\n}' },
  { method: 'POST', path: '/api/auth/login', auth: 'Public', purpose: 'Authenticate and issue JWT', detail: 'Finds the user, verifies the stored password hash and issues a signed JWT. Returned 200 OK during AWS smoke testing.', example: '{\n  "email": "alex@example.com",\n  "password": "<example-password>"\n}' },
  { method: 'GET', path: '/api/Users/me', auth: 'Bearer JWT', purpose: 'Read authenticated profile', detail: 'Authorization middleware validates the token. The controller parses the NameIdentifier claim into a GUID, delegates to the service and returns a safe UserDto without PasswordHash.', example: 'GET /api/Users/me\nAuthorization: Bearer <access-token>' },
  { method: 'GET', path: '/api/careerprofiles', auth: 'Bearer JWT', purpose: 'Read career profile', detail: 'Retrieves the authenticated user’s career-domain data, including a target role used in the resume workflow.', example: 'GET /api/careerprofiles\nAuthorization: Bearer <access-token>' },
  { method: 'GET', path: '/api/resumes', auth: 'Bearer JWT', purpose: 'List resumes', detail: 'Reads the user’s resume collection; detailed child content is maintained separately through the resume workflow.', example: 'GET /api/resumes\nAuthorization: Bearer <access-token>' },
  { method: 'GET', path: '/api/jobapplications', auth: 'Bearer JWT', purpose: 'Read tracked applications', detail: 'Supports the job tracker’s searchable and filterable list. The Angular service passes search and status values to the API.', example: 'GET /api/jobapplications\nAuthorization: Bearer <access-token>' },
  { method: 'POST', path: '/api/ai/resume-summary', auth: 'Resume workflow', purpose: 'Generate summary suggestion', detail: 'Uses the existing summary, skills and target role to request a suggestion through the provider abstraction. The final project uses an offline/mock provider rather than paid AI inference.', example: 'POST /api/ai/resume-summary\n// Existing summary + skills + target role' },
]

export const challenges = [
  { title: 'HTTPS frontend could not call the HTTP API', problem: 'The browser blocked direct requests from the HTTPS Angular application to the HTTP Elastic Beanstalk endpoint as mixed content.', solution: 'Changed the production Angular base URL to /api and configured CloudFront to route frontend assets and API traffic through a single browser origin.', result: 'Browser registration returned 201 and login returned 200.' },
  { title: 'Migration bundle failed on Linux', problem: 'A migration artifact intended for Linux was identified on the EC2 instance as a Windows PE executable.', solution: 'Inspected the artifact on Amazon Linux, switched to running dotnet ef directly from source, and supplied the required database and JWT settings through environment configuration.', result: 'EF verified that the production database schema was already up to date.' },
  { title: 'SPA routing and API behavior conflicted', problem: 'CloudFront produced 504 responses and routing mismatches during deployment debugging.', solution: 'Separated the default S3 behavior from /api/* and checked API health, origin routing and SPA navigation independently.', result: 'Dashboard, career profile, resumes and job tracking were exercised in the deployed browser application.' },
  { title: 'Paid AI inference was unsuitable for the demo', problem: 'A paid external model would require recurring API spend and credentials.', solution: 'Kept an interchangeable provider boundary and used mock/offline assistance. Suggestions are shown separately so users can accept or discard changes.', result: 'The resume experience remains demonstrable without claiming live LLM inference.' },
]
