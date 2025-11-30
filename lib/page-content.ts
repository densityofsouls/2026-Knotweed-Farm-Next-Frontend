import { supabase } from './supabase';

export async function getPageContent(pageKey: string) {
  try {
    const { data, error } = await supabase
      .from('page_content')
      .select('content')
      .eq('page_key', pageKey)
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return data.content;
  } catch (error) {
    console.error(`Error fetching ${pageKey} content:`, error);
    return null;
  }
}

export async function getAllPageContent() {
  try {
    const { data, error } = await supabase
      .from('page_content')
      .select('*');

    if (error || !data) {
      return {};
    }

    return data.reduce((acc, page) => {
      acc[page.page_key] = page.content;
      return acc;
    }, {} as Record<string, any>);
  } catch (error) {
    console.error('Error fetching page content:', error);
    return {};
  }
}
