import { supabase, type MoodType, type Mood, type SleepQuality } from './supabase';

export interface MoodEntry {
  moodType: MoodType | null;
  hadBreakfast: boolean;
  why: string;
  cigarettes: number;
  drinksOfficial: number;
  drinksUnofficial: number;
  sleepQuality: SleepQuality;
  didSport: boolean | null;
}

export async function saveMood(date: string, entry: MoodEntry): Promise<void> {
  const { error } = await supabase
    .from('moods')
    .upsert({
      date,
      mood_type: entry.moodType,
      had_breakfast: entry.hadBreakfast,
      why: entry.why,
      cigarettes: entry.cigarettes,
      drinks_official: entry.drinksOfficial,
      drinks_unofficial: entry.drinksUnofficial,
      sleep_quality: entry.sleepQuality,
      did_sport: entry.didSport,
      updated_at: new Date().toISOString()
    }, {
      onConflict: 'date'
    });

  if (error) {
    throw error;
  }
}

export async function getMoodByDate(date: string): Promise<Mood | null> {
  const { data, error } = await supabase
    .from('moods')
    .select('*')
    .eq('date', date)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getMoods(): Promise<Mood[]> {
  const { data, error } = await supabase
    .from('moods')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    throw error;
  }

  return data || [];
}

export function getMoodColor(moodType: MoodType): string {
  const colors = {
    trop_bien: '#22c55e',
    bien: '#eab308',
    bof: '#ef4444',
    cauchemar: '#000000'
  };
  return colors[moodType];
}

export function getMoodLabel(moodType: MoodType): string {
  const labels = {
    trop_bien: 'Trop bien',
    bien: 'Bien',
    bof: 'Bof',
    cauchemar: 'Un cauchemar'
  };
  return labels[moodType];
}
