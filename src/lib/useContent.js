import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export const FALLBACK = {
  profile: {
    name: 'Andi Ahmad Nurmadani',
    title: 'Server Administrator',
    tagline: "I keep servers alive so you don't have to.",
    bio: '',
    location: 'Indonesia',
    email: '',
    github: '',
    linkedin: '',
  },
  stats: [],
  areas: [],
  projects: [],
  experiences: [],
  achievements: [],
};

export function useContent() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [settings, areas, projects, experiences, achievements] = await Promise.all([
          supabase.from('site_settings').select('key,value'),
          supabase.from('areas').select('*').order('sort'),
          supabase.from('projects').select('*').order('sort'),
          supabase.from('experiences').select('*').order('sort'),
          supabase.from('achievements').select('*').order('sort'),
        ]);
        const map = Object.fromEntries((settings.data || []).map((r) => [r.key, r.value]));
        if (!alive) return;
        setContent({
          profile: { ...FALLBACK.profile, ...(map.profile || {}) },
          stats: map.stats || [],
          areas: areas.data || [],
          projects: projects.data || [],
          experiences: experiences.data || [],
          achievements: achievements.data || [],
        });
      } catch {
        if (alive) setContent(FALLBACK);
      }
    })();
    return () => { alive = false; };
  }, []);

  return content;
}
