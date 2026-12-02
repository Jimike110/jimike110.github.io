import type { Service } from './types'

export const services: Service[] = [
  {
    n: '01',
    title: 'Frontend engineering',
    description:
      'React and TypeScript interfaces that hold up in production: clear state, accessible components, sensible loading and failure states, and motion that supports the content instead of decorating it.',
    deliverables: ['React / TypeScript', 'Design systems', 'Responsive interfaces', 'Accessibility'],
  },
  {
    n: '02',
    title: 'Full-stack web applications',
    description:
      'End-to-end products with a Go API and PostgreSQL behind them. Authentication, permissions, data modelling and deployment are part of the same build, not an afterthought.',
    deliverables: ['Go APIs', 'PostgreSQL', 'Authentication', 'Docker'],
  },
  {
    n: '03',
    title: 'MVP development',
    description:
      'For a real business problem that needs a working product rather than a pitch deck. I scope the smallest honest version, build it, and document what is still missing.',
    deliverables: ['Product scoping', 'Working MVP', 'Deployment', 'Handover notes'],
  },
  {
    n: '04',
    title: 'Frontend rescue and improvement',
    description:
      'For an existing React application that has become hard to change. I trace the state, reduce the surface area, fix the parts that break under real use, and leave the code easier to work with.',
    deliverables: ['Code review', 'State refactor', 'Performance', 'Testing'],
  },
  {
    n: '05',
    title: 'API integration and collaboration',
    description:
      'Working alongside a backend or product team to connect interfaces to real services: contracts, error handling, analytics events and the unglamorous edge cases that decide whether a feature ships.',
    deliverables: ['API contracts', 'Integration', 'Analytics', 'Documentation'],
  },
]

export const process = [
  {
    n: '01',
    title: 'Understand',
    body: 'The business, the people using it, the constraints and what already exists. No design until the problem is clear.',
  },
  {
    n: '02',
    title: 'Define',
    body: 'A scope small enough to finish and specific enough to test. Decisions are written down before they become code.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'Small, reviewable increments with the real data path in place early. Design and engineering move together.',
  },
  {
    n: '04',
    title: 'Hand over',
    body: 'Deployment, documentation and an honest list of what is finished, what is not, and what should happen next.',
  },
]

export const engagements = [
  {
    title: 'Project build',
    body: 'A defined product or feature, from scope to deployment. Best for an MVP, a new interface or a system that needs to exist end to end.',
  },
  {
    title: 'Ongoing collaboration',
    body: 'A few days a week alongside an existing team. Useful when there is more work than frontend capacity and the codebase already has direction.',
  },
  {
    title: 'Technical review',
    body: 'A focused pass over an existing frontend: state, structure, accessibility and the places most likely to break next.',
  },
]

export const faqs = [
  {
    q: 'What kind of work do you take on?',
    a: 'Product frontends, full-stack web applications and MVPs where the problem is real and the scope can be defined. I am most useful when the work involves React, TypeScript and a backend I can reason about.',
  },
  {
    q: 'Do you work alone?',
    a: 'For small products, yes. For larger builds I collaborate with designers and backend engineers, and I am comfortable joining an existing team and its review process.',
  },
  {
    q: 'How do you price work?',
    a: 'There is no fixed price list. After a short conversation about scope, I propose a fixed price for a defined build or a day rate for ongoing collaboration. You will know the number before work starts.',
  },
  {
    q: 'Can you work with an existing codebase?',
    a: 'Yes. I start by reading it: the state model, the API contracts and the parts that already cause problems. The first deliverable is usually a short assessment, not a rewrite.',
  },
  {
    q: 'What does handover include?',
    a: 'A running deployment, a README that explains how to run and deploy it, the decisions that are not obvious from the code, and a list of known gaps.',
  },
]
