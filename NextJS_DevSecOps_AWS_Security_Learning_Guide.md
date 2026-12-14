# Securing a Next.js Website: A Practical Cybersecurity Learning Project

**Learning path:** Application Security → DevSecOps → AWS Fundamentals →
AWS IAM → Cloud Security\
**Starting architecture:** Next.js + GitHub (public repository) +
Netlify (automatic deployment)\
**Purpose:** Use an existing website as a safe, practical environment
for learning how to secure code, development workflows, deployments and
cloud infrastructure.

------------------------------------------------------------------------

## 1. What this project is about

You are already building a website with Next.js, storing its code in
GitHub and deploying it to Netlify whenever you push changes. That is a
useful starting point for cybersecurity because a real website has
several security boundaries:

-   The source code and its dependencies need to be trustworthy.
-   The GitHub repository needs appropriate access controls.
-   The deployment process needs to use secrets safely and only deploy
    trusted changes.
-   The live website needs protection against common web application
    attacks.
-   The infrastructure hosting the website needs secure identities,
    permissions, network controls, logging and monitoring.

We will improve the existing project gradually. We will not replace the
current hosting arrangement or make risky production changes just to
follow a tutorial. Later, we will create a separate AWS learning
environment and, when appropriate, connect a test deployment to AWS.

### Learning outcomes

By the end, you should be able to:

1.  Explain the security purpose of the main components in a modern web
    deployment.
2.  Identify common risks in a Next.js application and its dependencies.
3.  protect source code, credentials and deployment workflows.
4.  Add automated security checks to a CI/CD pipeline.
5.  Explain AWS IAM users, roles, policies, trust policies and least
    privilege.
6.  Secure basic AWS resources such as S3, EC2 and VPC networking.
7.  Use audit logs and security monitoring to investigate activity.
8.  Write a short security assessment with findings, risks and
    remediation actions.

------------------------------------------------------------------------

## 2. Understand the current architecture

The current flow is:

``` text
Developer's computer
       |
       | edit and test Next.js code
       v
Local project in VS Code
       |
       | git commit / git push
       v
GitHub repository (currently public)
       |
       | Netlify watches the connected repository
       v
Netlify build and deployment
       |
       v
Live website
```

### What each component does

  -----------------------------------------------------------------------
  Component               What it does            Why it matters for
                                                  security
  ----------------------- ----------------------- -----------------------
  Developer's computer    Where you edit and run  Keep the machine
                          the project             updated, protect
                                                  accounts and avoid
                                                  storing secrets
                                                  carelessly.

  VS Code                 Code editor             Helps inspect source
                                                  files, configuration
                                                  and dependencies.
                                                  Extensions should come
                                                  from trusted
                                                  publishers.

  Next.js                 React framework used to Provides routing,
                          build the website       rendering and
                                                  server-side
                                                  capabilities. Security
                                                  depends on how routes,
                                                  inputs, data and
                                                  configuration are
                                                  implemented.

  Git                     Version-control system  Records changes and
                                                  allows you to review,
                                                  compare and roll back
                                                  code.

  GitHub                  Hosts the Git           Repository permissions,
                          repository and supports MFA, branch rules,
                          collaboration           secret protection and
                                                  workflow permissions
                                                  help protect the code
                                                  supply chain.

  Netlify                 Builds and hosts the    Holds deployment
                          deployed website        configuration and
                                                  possibly environment
                                                  variables. Account
                                                  access and build
                                                  settings must be
                                                  protected.

  npm                     JavaScript package      Installs libraries your
                          manager                 application depends on.
                                                  A vulnerable or
                                                  compromised dependency
                                                  can affect your
                                                  application.

  Browser                 Runs the client-facing  Anything sent to the
                          website                 browser should be
                                                  treated as visible to
                                                  visitors.
  -----------------------------------------------------------------------

### Important distinction: front end and back end

A website can look like a front-end-only project but still contain
server-side functionality. Next.js can run server-side code through
features such as Route Handlers, Server Actions and server-rendered
components. We need to inspect how your particular project is built
before deciding which controls apply.

Never put private credentials in browser-accessible code. In Next.js,
variables beginning with `NEXT_PUBLIC_` are intended to be exposed to
the browser and must not contain secrets.

------------------------------------------------------------------------

## 3. The learning roadmap

We will follow this sequence. Each stage builds on the previous one.

  -----------------------------------------------------------------------
  Stage             Focus             What you will     Evidence to keep
                                      practise          
  ----------------- ----------------- ----------------- -----------------
  1                 Repository and    Git status,       Repository
                    account security  tracked files,    security
                                      `.gitignore`,     checklist
                                      GitHub security   
                                      settings          

  2                 Dependency        `npm audit`,      Dependency audit
                    security          package review,   notes
                                      safe updates      

  3                 Secure            GitHub Actions,   CI workflow and
                    development       automated checks, successful run
                    pipeline          permissions       

  4                 Web application   Security headers, Web security
                    security          input handling,   review
                                      authentication    
                                      and OWASP risks   
                                      where relevant    

  5                 Netlify           Environment       Deployment
                    deployment        variables, deploy security notes
                    security          contexts, access  
                                      and build         
                                      configuration     

  6                 AWS fundamentals  Accounts,         AWS environment
                                      regions,          diagram
                                      services, billing 
                                      and shared        
                                      responsibility    

  7                 AWS IAM           Policies, roles,  IAM policy
                                      trust             exercises
                                      relationships,    
                                      MFA and least     
                                      privilege         

  8                 AWS               S3, VPC, security Secure cloud lab
                    infrastructure    groups, EC2 and   
                                      encryption        

  9                 Monitoring and    CloudTrail,       Investigation and
                    assessment        CloudWatch,       risk report
                                      GuardDuty and AWS 
                                      Config            
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# Part A --- Secure the existing website

## 4. Stage 1: Protect the repository and credentials

### 4.1 Git status

Run:

``` bash
git status
```

**What it does:** Shows which files have changed, which are staged for
commit and whether your working directory is clean.

**Why we use it:** Before changing security settings or files, you
should know whether you have unfinished work. This reduces the chance of
accidentally including unrelated changes in a commit.

### 4.2 Git remote

Run:

``` bash
git remote -v
```

**What it does:** Displays the remote repositories connected to your
local project, usually the GitHub repository used for pushing and
pulling.

**Why we use it:** It confirms which repository receives your code.
Check that it is the correct repository before pushing changes.

### 4.3 Git-tracked files

Run:

``` bash
git ls-files
```

**What it does:** Lists files currently tracked by Git.

**Why we use it:** A file being present on your computer does not
automatically mean it is in GitHub. This command helps identify whether
files such as `.env.local` have been committed.

**Security warning:** Do not publish or paste the contents of
environment files. If a real secret was ever committed to a public
repository, assume it may have been exposed. Revoke or rotate it.
Removing it from the latest commit does not make the old credential
safe.

### 4.4 `.gitignore`

A `.gitignore` file tells Git which untracked files it should normally
ignore.

For a Next.js project, common entries include:

``` gitignore
node_modules/
.next/
out/
.env
.env.*
!.env.example
```

**What each entry means:**

-   `node_modules/`: installed packages; normally recreated from the
    package files.
-   `.next/`: generated Next.js build output.
-   `out/`: generated static export output, if used.
-   `.env` and `.env.*`: environment files that may contain credentials
    or configuration.
-   `!.env.example`: allows a safe example template to be committed.

**Important limitation:** `.gitignore` does not untrack a file that Git
already tracks. If a secret file has already been committed, deal with
the credential first and then carefully remove the file from tracking.

### 4.5 Environment variables and secrets

Environment variables let an application read configuration without
hard-coding it into source files.

Examples include API tokens, database connection strings and service
credentials.

In Next.js:

-   Server-only environment variables should not be exposed to the
    browser.
-   Variables prefixed with `NEXT_PUBLIC_` are included in
    browser-facing code and must be treated as public.
-   A `.env.example` file can document the names of required variables
    using placeholder values, not real secrets.
-   Production secrets should be stored in the hosting provider's secure
    environment-variable settings, not committed to Git.

**Exercise:** Inspect the names of environment variables your project
expects. Do not copy their values into notes, screenshots or chat
messages.

### 4.6 GitHub account and repository controls

Review these controls in GitHub:

-   **Multi-factor authentication (MFA):** Adds another verification
    step to protect account access.
-   **Repository access:** Check who can write to or administer the
    repository.
-   **Branch protection or rulesets:** Can require reviews and
    successful checks before changes reach a protected branch.
-   **Dependabot alerts:** Notifies you about known vulnerable
    dependencies.
-   **Secret scanning and push protection:** Where available for your
    repository and plan, helps identify or block exposed credentials.
-   **Code scanning:** Can identify certain code-level security
    weaknesses.

A public repository is not automatically insecure. Public source code
can be appropriate for a portfolio. The key is to ensure that it
contains no secrets, personal data or private business information, and
that write access is tightly controlled.

------------------------------------------------------------------------

## 5. Stage 2: Understand and review dependencies

Modern JavaScript projects use third-party packages. These packages save
development time, but they also create a supply-chain risk: a
vulnerability in a dependency can affect your application.

First, identify your package manager. The presence of
`package-lock.json` normally indicates npm. `yarn.lock` indicates Yarn,
and `pnpm-lock.yaml` indicates pnpm.

If the project uses npm, run:

``` bash
npm audit
```

**What it does:** Checks the dependency tree against known security
advisories.

**What to learn from the output:**

-   Package name: which dependency is affected.
-   Severity: how serious the advisory is assessed to be.
-   Direct or transitive dependency: whether your project uses the
    package directly or another package brings it in.
-   Vulnerable version range: which versions are affected.
-   Fix availability: whether a safer version is available.

Then run:

``` bash
npm outdated
```

**What it does:** Shows packages for which newer versions are available.

**Important:** An outdated package is not necessarily vulnerable, and a
newer version is not automatically safe for your application. Review
changes and test before updating.

Avoid blindly running:

``` bash
npm audit fix --force
```

The `--force` option can introduce breaking changes. Understand the
finding, choose an appropriate update, run tests and review the result.

**Exercise:** Record the number of vulnerabilities by severity, the
affected packages, whether fixes are available and what you did. Do not
claim that the application is secure merely because an audit reports
zero vulnerabilities; audits have limitations.

------------------------------------------------------------------------

## 6. Stage 3: Add automated checks with GitHub Actions

A CI/CD pipeline automates parts of the process of checking and
deploying code.

-   **Continuous Integration (CI):** Automatically checks changes, for
    example by installing dependencies, linting and running tests.
-   **Continuous Delivery/Deployment (CD):** Prepares or automatically
    releases changes to an environment.

Your current setup already deploys when you push to GitHub through
Netlify. We will first add checks, without changing the deployment
process.

### What GitHub Actions does

GitHub Actions runs workflows in response to events such as a push or
pull request.

A workflow can:

1.  Check out the repository.
2.  Set up the required Node.js version.
3.  Install dependencies.
4.  Run linting and tests.
5.  Run selected security checks.
6.  Report whether the checks passed or failed.

### Why it matters

Without automated checks, a developer might push a change that
introduces a bug or known vulnerable dependency. Automated checks
provide repeatable feedback before changes are accepted or deployed.

### Security concepts to learn

-   Workflow permissions: grant a workflow only the GitHub permissions
    it needs.
-   Pinned actions: reduce the risk of an action changing unexpectedly;
    pinning to a full commit SHA is the strongest reference.
-   Secrets: expose credentials only to the job or step that needs them.
-   Pull requests: allow changes to be reviewed before merging.
-   Protected branches: help prevent unreviewed or failing changes from
    reaching the main branch.

We will create a workflow only after checking your existing scripts in
`package.json` and identifying the correct Node.js version. Do not copy
a generic workflow blindly.

------------------------------------------------------------------------

## 7. Stage 4: Web application security

Next.js is a framework, not a guarantee that the application is secure.
We will inspect the features your website actually uses.

### 7.1 Security headers

HTTP response headers can tell browsers to apply additional security
protections.

Examples include:

  -----------------------------------------------------------------------
  Header                              Purpose
  ----------------------------------- -----------------------------------
  `Content-Security-Policy` (CSP)     Restricts which sources the browser
                                      may load scripts, styles, images
                                      and other resources from.

  `Strict-Transport-Security` (HSTS)  Tells browsers to use HTTPS for
                                      future connections after a valid
                                      HTTPS response.

  `X-Content-Type-Options: nosniff`   Helps prevent browsers from
                                      guessing a different content type.

  `Referrer-Policy`                   Controls how much referrer
                                      information is sent with requests.

  `frame-ancestors` in CSP            Controls which sites can embed the
                                      page in a frame, helping prevent
                                      clickjacking.
  -----------------------------------------------------------------------

We will choose and test headers based on the site's needs. An overly
restrictive CSP can break legitimate scripts, images, analytics or
embedded services. HSTS should only be enabled when HTTPS is correctly
configured.

### 7.2 Input validation and output handling

If the website has forms, search, booking requests or other user input,
we need to understand:

-   Which fields accept user input.
-   Where the input goes.
-   Whether it is validated on the server.
-   Whether it is safely displayed or stored.
-   Whether any external service receives it.

Client-side validation improves usability but is not a security
boundary. Server-side validation is required wherever the server
processes untrusted input.

### 7.3 Authentication and authorisation

If the website has an admin area or user accounts:

-   Authentication asks, "Who are you?"
-   Authorisation asks, "What are you allowed to do?"

A logged-in user should not automatically have administrator
permissions. Sensitive operations need server-side authorisation checks.

If the website is purely static and has no accounts or private data, we
will not add unnecessary authentication features just for the sake of
the exercise.

### 7.4 OWASP

The OWASP Top 10 is a widely used awareness document describing
important categories of web application security risks.

We will use it as a review guide, not as a claim that every category
applies to this website. Relevant areas may include access-control
failures, security misconfiguration, injection, authentication failures
and vulnerable or outdated components.

------------------------------------------------------------------------

## 8. Stage 5: Secure the Netlify deployment

Netlify currently builds and deploys your website when you push to
GitHub.

We will review:

-   Which GitHub repository is connected.
-   Which branch deploys to production.
-   Whether pull requests create preview deployments.
-   Who can access the Netlify team and site settings.
-   Where environment variables are stored.
-   Which environment variables are available to production and
    previews.
-   Whether deploy previews could expose test data or private
    configuration.

### Important deployment principle

A preview deployment is not automatically safe just because it is not
the main production website. It may still use real environment variables
or connect to production services. We should separate preview and
production credentials where possible.

Do not paste Netlify environment-variable values into GitHub, source
files or project documentation.

------------------------------------------------------------------------

# Part B --- Move into AWS cloud security

## 9. Why AWS comes after the website security work

The website project teaches you how code and deployment work. AWS will
introduce the cloud infrastructure and identity controls that support
applications.

We will start with a separate AWS learning environment. We will not
migrate your mum's live website to AWS just to learn.

### AWS components and what they do

  -----------------------------------------------------------------------
  AWS component           What it does            Security value
  ----------------------- ----------------------- -----------------------
  AWS account             Boundary for AWS        Provides an environment
                          resources, billing and  in which to organise
                          access                  and govern resources.

  AWS IAM                 Controls identities and Determines who or what
                          permissions             can perform actions.

  IAM policy              JSON document defining  Allows or denies
                          permissions             specific actions on
                                                  specified resources.

  IAM role                Identity that can be    Provides temporary
                          assumed by a trusted    permissions without
                          principal               sharing long-term user
                                                  credentials.

  Trust policy            Defines who can assume  Controls which
                          a role                  identities or services
                                                  may use that role.

  MFA                     Requires an additional  Makes account
                          authentication factor   compromise harder.

  S3                      Object storage          Stores files and data;
                                                  access and encryption
                                                  must be configured
                                                  appropriately.

  EC2                     Virtual server service  Runs workloads;
                                                  requires
                                                  operating-system and
                                                  network hardening.

  VPC                     Isolated virtual        Helps control network
                          network                 boundaries and
                                                  connectivity.

  Security group          Stateful virtual        Restricts inbound and
                          firewall for supported  outbound network
                          resources               traffic.

  CloudTrail              Records AWS account     Supports audit,
                          activity and API events investigation and
                                                  accountability.

  CloudWatch              Collects logs, metrics  Helps monitor systems
                          and alarms              and detect operational
                                                  problems.

  GuardDuty               Managed                 Analyses supported data
                          threat-detection        sources for suspicious
                          service                 activity.

  AWS Config              Records and evaluates   Helps identify
                          resource configurations configuration changes
                                                  and assess compliance.

  CloudFront              Content delivery        Distributes website
                          network                 content and can add
                                                  security controls at
                                                  the edge.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 10. AWS IAM: the central learning objective

IAM stands for **Identity and Access Management**.

The central question is:

> Who or what is trying to do something, and exactly what should it be
> allowed to do?

### 10.1 IAM identities

-   **IAM user:** An identity created in an AWS account. For human
    access, AWS generally recommends federation or IAM Identity Center
    rather than creating long-term IAM users wherever possible.
-   **IAM group:** A way to organise IAM users and attach permissions to
    them.
-   **IAM role:** An identity with permissions that a trusted person,
    application or service can assume.

### 10.2 IAM policies

An IAM policy is commonly written in JSON. It describes permissions.

A simplified example of a policy that allows listing one named S3 bucket
is:

``` json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::example-learning-bucket"
    }
  ]
}
```

This example is for learning only. It allows listing the specified
bucket; it does not grant permission to read or download the objects
inside it.

Understand the main fields:

-   `Version`: policy language version.
-   `Statement`: one or more permission statements.
-   `Effect`: `Allow` or `Deny`.
-   `Action`: the AWS API actions covered.
-   `Resource`: the resource to which the statement applies.

### 10.3 Least privilege

Least privilege means giving an identity only the permissions it needs,
for only the resources it needs, for only as long as it needs them.

For example, a website deployment workflow might need permission to
upload files to one specific S3 bucket. It should not automatically
receive permission to administer every AWS service.

### 10.4 Trust policy versus permissions policy

These are different:

-   A **trust policy** determines who is allowed to assume a role.
-   A **permissions policy** determines what the role can do after it
    has been assumed.

This distinction is especially important when connecting GitHub Actions
to AWS.

### 10.5 GitHub Actions and AWS OIDC

Later, we can configure GitHub Actions to request a short-lived identity
token and have AWS verify it through OpenID Connect (OIDC).

The flow is:

``` text
GitHub Actions workflow
        |
        | requests an OIDC identity token
        v
AWS IAM identity provider
        |
        | validates the trusted issuer and claims
        v
AWS IAM role trust policy
        |
        | permits role assumption when conditions match
        v
Temporary AWS credentials
        |
        v
Only the AWS actions allowed by the role's policies
```

This avoids storing a permanent AWS access key in GitHub secrets. The
trust policy should restrict which repository, branch or workflow
identity can assume the role.

------------------------------------------------------------------------

## 11. AWS learning exercises

We will do these in a separate learning account or carefully isolated
lab environment.

### Exercise A: IAM permissions

1.  Create a limited role for a learning task.
2.  Attach a narrowly scoped policy.
3.  Test an action that should be allowed.
4.  Test an action that should be denied.
5.  Inspect the error and understand why it happened.
6.  Review the policy and improve it if necessary.

**Learning outcome:** Explain IAM policies, role assumption and least
privilege.

### Exercise B: Secure an S3 bucket

1.  Create a test bucket with a unique name.
2.  Keep S3 Block Public Access enabled.
3.  Review default encryption.
4.  Enable versioning if appropriate for the exercise.
5.  Apply a restrictive bucket policy only if needed.
6.  Test access with the limited role.
7.  Review the relevant activity in CloudTrail.

**Learning outcome:** Explain object storage, encryption, access
policies and public-access risk.

### Exercise C: Investigate CloudTrail events

1.  Enable or review an appropriate CloudTrail trail.
2.  Perform a harmless test action, such as creating a test bucket.
3.  Locate the corresponding event.
4.  Identify the actor, action, time and resource.
5.  Explain whether the action was expected.

**Learning outcome:** Understand cloud audit logs and basic
investigation.

### Exercise D: Build a small network

1.  Learn what a VPC is.
2.  Create or inspect a learning VPC.
3.  Understand public and private subnets.
4.  Review route tables.
5.  Create a security group with narrowly scoped rules.
6.  Explain why exposing unnecessary ports increases risk.

**Learning outcome:** Understand basic AWS network security.

------------------------------------------------------------------------

## 12. Cost and safety rules for the AWS lab

Before creating AWS resources:

1.  Secure the AWS root account with MFA.
2.  Do not create or use root access keys for everyday tasks.
3.  Set an AWS Budget and billing alerts.
4.  Start with low-cost exercises and check the current pricing for each
    service and region.
5.  Avoid leaving resources running when they are not needed.
6.  Delete test resources when finished, after checking whether they
    have dependencies.
7.  Never test against systems you do not own or have permission to
    assess.
8.  Never commit AWS credentials, private keys or tokens to GitHub.

A budget alert is not a hard spending cap. It can notify you after costs
are incurred, so you must still monitor usage and clean up resources.

------------------------------------------------------------------------

# Part C --- Document your work like a security professional

## 13. Keep a project evidence folder

Create a folder in your project or a separate learning repository, for
example:

``` text
security-learning/
│
├── README.md
├── architecture/
│   └── current-architecture.md
├── repository-security/
│   └── repository-review.md
├── dependency-security/
│   └── npm-audit-notes.md
├── devsecops/
│   └── github-actions-review.md
├── web-security/
│   └── application-security-review.md
├── aws/
│   ├── iam-lab.md
│   ├── s3-security-lab.md
│   ├── cloudtrail-investigation.md
│   └── network-security-lab.md
└── risk-assessment/
    └── risk-register.md
```

Do not put credentials, private customer information, personal data or
confidential business information in a public portfolio repository. Use
sanitised screenshots and example values.

## 14. Use a simple risk register

A risk register records security issues, their possible impact and what
should be done about them.

  -----------------------------------------------------------------------
  ID                Example finding   Potential impact  Example treatment
  ----------------- ----------------- ----------------- -----------------
  R-01              Secret            Unauthorised use  Revoke and rotate
                    accidentally      of an external    the secret,
                    committed to a    service           remove exposure
                    public repository                   and review logs

  R-02              Dependency has a  Application       Assess exposure,
                    known exploitable compromise or     update safely and
                    vulnerability     service           test
                                      disruption        

  R-03              Deployment        Unauthorised      Apply least
                    workflow has      changes to cloud  privilege and
                    excessive         resources         restrict the
                    permissions                         workflow identity

  R-04              Storage bucket is Unauthorised data Block public
                    publicly          disclosure        access and review
                    accessible                          bucket policies
                    unintentionally                     

  R-05              Insufficient      Difficult to      Enable
                    audit logging     investigate       appropriate
                                      suspicious        logging, protect
                                      activity          logs and review
                                                        them
  -----------------------------------------------------------------------

These are example risks, not claims that your website currently has
these weaknesses.

A useful assessment records:

-   Finding: what you observed.
-   Evidence: how you verified it.
-   Risk: what could happen and why it matters.
-   Severity: how serious the risk is.
-   Recommendation: what should change.
-   Owner: who is responsible.
-   Status: open, in progress or resolved.
-   Retest: how you confirmed the fix worked.

------------------------------------------------------------------------

## 15. How to describe the completed project on your CV

Only use a completed-project description once you have actually carried
out the work. Update it to reflect what you implemented and tested.

**Secure Next.js Application and DevSecOps Learning Project**

-   Reviewed a Next.js application's repository, configuration and
    dependency security.
-   Applied secure secret-handling practices and reviewed GitHub
    repository protections.
-   Implemented automated code-quality and security checks in a CI
    workflow.
-   Assessed relevant web application security controls and deployment
    configuration.
-   Built an AWS learning environment to practise IAM roles,
    least-privilege policies, S3 access controls and CloudTrail
    auditing.
-   Documented security findings, evidence, risks and remediation
    actions.

This project can demonstrate practical learning relevant to application
security, cloud security, DevSecOps and GRC. It does not replace
professional experience or a formal security qualification, but it gives
you concrete work to explain in interviews.

------------------------------------------------------------------------

# Part D --- Your immediate first steps

## 16. Start with the existing project, not AWS

Complete these in order:

1.  Open the Next.js project in VS Code.
2.  Run `git status`.
3.  Run `git remote -v`.
4.  Identify the package manager by checking for `package-lock.json`,
    `yarn.lock` or `pnpm-lock.yaml`.
5.  Inspect `.gitignore`.
6.  Run `git ls-files` to check what is tracked.
7.  Check for environment files and secrets without displaying their
    contents.
8.  Run the appropriate dependency audit (`npm audit` if using npm).
9.  Review GitHub repository security settings.

Do not make a production deployment change yet. First understand the
existing setup and record what you find.

### Commands for the initial npm-based review

``` bash
git status
git remote -v
git ls-files
npm audit
npm outdated
```

Use the npm commands only if this project uses npm. If it uses Yarn or
pnpm, use the corresponding package-manager commands instead.

------------------------------------------------------------------------

## 17. A glossary to keep beside you

  -----------------------------------------------------------------------
  Term                                Plain-English meaning
  ----------------------------------- -----------------------------------
  Authentication                      Proving who you are

  Authorisation                       Deciding what you are allowed to do

  IAM                                 AWS identity and permission
                                      management

  Least privilege                     Giving only the access required

  MFA                                 Using more than one verification
                                      factor

  Secret                              A credential such as a password,
                                      API key or token

  Environment variable                Configuration supplied to an
                                      application at runtime or build
                                      time

  Dependency                          A package or library your
                                      application relies on

  Vulnerability                       A weakness that could be exploited

  CI/CD                               Automated processes for checking
                                      and delivering code

  SAST                                Static Application Security
                                      Testing; examining code without
                                      running the application

  DAST                                Dynamic Application Security
                                      Testing; testing a running
                                      application

  OIDC                                A standard that lets one system
                                      verify an identity assertion from
                                      another

  Encryption at rest                  Protecting stored data using
                                      encryption

  Encryption in transit               Protecting data while it moves
                                      between systems

  Audit log                           A record of actions and events

  CSP                                 Browser policy restricting
                                      permitted content sources

  VPC                                 An isolated virtual network in AWS

  Security group                      A set of network traffic rules for
                                      supported AWS resources

  CloudTrail                          AWS service that records account
                                      activity and API events

  Shared responsibility model         The division of security
                                      responsibilities between AWS and
                                      the customer
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 18. Official learning references

Use official documentation as the main reference:

-   [Next.js documentation](https://nextjs.org/docs)
-   [Next.js security
    guidance](https://nextjs.org/docs/app/guides/data-security)
-   [GitHub security features](https://docs.github.com/en/code-security)
-   [GitHub Actions documentation](https://docs.github.com/en/actions)
-   [Netlify documentation](https://docs.netlify.com/)
-   [AWS Skill Builder](https://skillbuilder.aws/)
-   [AWS IAM best
    practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
-   [AWS security documentation](https://docs.aws.amazon.com/security/)
-   [OWASP Top 10](https://owasp.org/www-project-top-ten/)

------------------------------------------------------------------------

## Final learning principle

For every change you make, be able to answer five questions:

1.  **What am I configuring?**
2.  **What security risk does it address?**
3.  **How does the component work?**
4.  **How can I test that it works?**
5.  **What evidence can I keep to demonstrate the result?**

If you can answer those questions, you are developing practical security
understanding rather than simply following a checklist.
