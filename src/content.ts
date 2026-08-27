import type { LucideIcon } from 'lucide-react'
import { Award, Code2, GitBranch, GraduationCap, Link, Network, ShieldCheck, Terminal, Trophy } from 'lucide-react'

export const profile = {
  name: 'Jatin',
  role: 'IT Student · Cybersecurity Learner',
  institution: 'Maharaja Agrasen Institute of Technology, Delhi',
  year: '2nd Year',
  about: 'I am a second-year Information Technology student at MAIT, Delhi, building a strong foundation in cybersecurity, networking, and Linux systems.',
  goals: 'I am working toward a career in a Security Operations Center (SOC) and Digital Forensics—where curious investigation and dependable systems meet.',
}

export const skills: { name: string; detail: string; icon: LucideIcon }[] = [
  { name: 'Java', detail: 'Programming foundations', icon: Code2 },
  { name: 'Networking', detail: 'Network concepts & security', icon: Network },
  { name: 'Linux', detail: 'Command-line & systems', icon: Terminal },
]

export const links = {
  networkSentinel: 'https://github.com/JatinRajputexe/network-sentinel',
  github: 'https://github.com/JatinRajputexe',
  linkedin: 'https://www.linkedin.com/in/jatinrajput-0415l/',
  hackerrank: 'https://www.hackerrank.com/profile/jatinrajput_edu',
  leetcode: 'https://leetcode.com/u/JayyRajput/',
}

export const profileLinks: { label: string; handle: string; href: string; icon: LucideIcon; tone: string }[] = [
  { label: 'GitHub', handle: '@JatinRajputexe', href: links.github, icon: GitBranch, tone: 'blue' },
  { label: 'LinkedIn', handle: 'Connect with me', href: links.linkedin, icon: Link, tone: 'sky' },
  { label: 'HackerRank', handle: 'View profile', href: links.hackerrank, icon: Trophy, tone: 'green' },
  { label: 'LeetCode', handle: 'View profile', href: links.leetcode, icon: Code2, tone: 'amber' },
]

export const futureSections: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Achievements', description: 'Milestones and recognitions will be added here as the journey grows.', icon: Trophy },
  { title: 'Internships & Experience', description: 'Professional experiences and hands-on learning to be updated.', icon: GraduationCap },
  { title: 'Coding Progress', description: 'Problem-solving milestones, ratings, and badges are on the way.', icon: Code2 },
  { title: 'Creative Work', description: 'Experiments and creative explorations will appear here in future.', icon: Award },
]

export const journey = [
  { label: 'Now', title: 'Building foundations', body: 'Growing through Java, Networking, and Linux.' },
  { label: 'In progress', title: 'Network Sentinel', body: 'Developing a cybersecurity-focused project.' },
  { label: 'Next', title: 'SOC & Digital Forensics', body: 'Working toward a focused security career.' },
]

export const club = { name: 'Rakshna MAIT', description: 'Society & club participation' }
export const certification = { name: 'Cisco Networking Basics', issuer: 'Cisco', icon: ShieldCheck }
