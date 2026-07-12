/**
 * icons.jsx
 * Central icon resolver — maps string names (used in data files)
 * to Lucide React components so data files stay serialisable.
 *
 * NOTE: lucide-react removed brand icons (Github, Linkedin, Twitter).
 * We use neutral substitutes:
 *   Github   → GitFork
 *   Linkedin → Briefcase
 *   Twitter  → MessageCircle
 */

import {
  BookOpen, User, Clock, Layers, FlaskConical, Trophy,
  Wrench, Star, Mail, Code2, Server, Cloud, Monitor, Brain,
  ArrowLeft, ArrowRight, ExternalLink,
  GitMerge, GitFork, GraduationCap, Award, Medal, MapPin, AtSign,
  ChevronRight, ChevronLeft, Menu, X, Briefcase, MessageCircle,
} from 'lucide-react';

const ICON_MAP = {
  BookOpen, User, Clock, Layers, FlaskConical, Trophy,
  Wrench, Star, Mail, Code2, Server, Cloud, Monitor, Brain,
  ArrowLeft, ArrowRight, ExternalLink,
  GitMerge, GraduationCap, Award, Medal, MapPin, AtSign,
  ChevronRight, ChevronLeft, Menu, X,
  // Brand icon replacements
  Github:   GitFork,
  Linkedin: Briefcase,
  Twitter:  MessageCircle,
};

/**
 * Resolve an icon by string name.
 * @param {string} name — must match a key in ICON_MAP
 * @param {object} props — forwarded to the Lucide component
 */
export function Icon({ name, ...props }) {
  const Component = ICON_MAP[name];
  if (!Component) return null;
  return <Component {...props} />;
}

// Named re-exports for direct use
export {
  BookOpen, User, Clock, Layers, FlaskConical, Trophy,
  Wrench, Star, Mail, Code2, Server, Cloud, Monitor, Brain,
  ArrowLeft, ArrowRight, ExternalLink,
  GitMerge, GitFork, GraduationCap, Award, Medal, MapPin, AtSign,
  ChevronRight, ChevronLeft, Menu, X,
  // Aliased brand substitutes — import these the same way as before
  GitFork   as Github,
  Briefcase as Linkedin,
  MessageCircle as Twitter,
};
