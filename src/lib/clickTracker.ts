import { supabase } from "@/integrations/supabase/client";

export const trackClick = async (buttonName: 'solicitarGuincho' | 'ligueAgora' | 'whatsappFlutuante') => {
  try {
    await supabase.from('click_stats').insert({
      button_name: buttonName,
      user_agent: navigator.userAgent,
      page_url: window.location.href
    });
  } catch (error) {
    console.error('Erro ao rastrear clique:', error);
  }
};
