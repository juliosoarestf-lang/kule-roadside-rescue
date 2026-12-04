import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

interface ClickStats {
  solicitarGuincho: number;
  ligueAgora: number;
  whatsappFlutuante: number;
  total: number;
}

const Clique = () => {
  const [stats, setStats] = useState<ClickStats>({
    solicitarGuincho: 0,
    ligueAgora: 0,
    whatsappFlutuante: 0,
    total: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    const { data, error } = await supabase
      .from('click_stats')
      .select('button_name');

    if (error) {
      console.error('Erro ao buscar estatísticas:', error);
      return;
    }

    const solicitarGuincho = data?.filter(d => d.button_name === 'solicitarGuincho').length || 0;
    const ligueAgora = data?.filter(d => d.button_name === 'ligueAgora').length || 0;
    const whatsappFlutuante = data?.filter(d => d.button_name === 'whatsappFlutuante').length || 0;

    setStats({
      solicitarGuincho,
      ligueAgora,
      whatsappFlutuante,
      total: solicitarGuincho + ligueAgora + whatsappFlutuante
    });
    setLoading(false);
  };

  useEffect(() => {
    fetchStats();

    const channel = supabase
      .channel('click-stats-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'click_stats'
        },
        () => {
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-400">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="container mx-auto max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1">
            Estatísticas
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
            <span>Tempo real</span>
          </div>
        </div>

        {/* Total no topo */}
        <div className="bg-gray-900 text-white rounded-lg p-6 flex justify-between items-center mb-8">
          <span className="font-medium">Total de Cliques</span>
          <span className="text-4xl font-bold">{stats.total}</span>
        </div>

        <div className="space-y-4 mb-12">
          <div className="bg-gray-50 rounded-lg p-6 flex justify-between items-center">
            <span className="text-gray-600">Solicitar Guincho</span>
            <span className="text-3xl font-semibold text-gray-800">{stats.solicitarGuincho}</span>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 flex justify-between items-center">
            <span className="text-gray-600">Ligue Agora</span>
            <span className="text-3xl font-semibold text-gray-800">{stats.ligueAgora}</span>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 flex justify-between items-center">
            <span className="text-gray-600">WhatsApp Flutuante</span>
            <span className="text-3xl font-semibold text-gray-800">{stats.whatsappFlutuante}</span>
          </div>
        </div>

        <Button 
          asChild
          variant="outline"
          className="w-full border-gray-200 text-gray-600 hover:bg-gray-50"
        >
          <a href="/">Voltar</a>
        </Button>
      </div>
    </div>
  );
};

export default Clique;
