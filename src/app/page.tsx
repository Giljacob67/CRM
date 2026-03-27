export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white">Tax Group CRM</h1>
          <p className="text-gray-400 mt-2">Sistema de prospecção operacional</p>
        </header>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Contas Ativas", value: "0", color: "blue" },
            { label: "Novas (semana)", value: "0", color: "green" },
            { label: "Reuniões Agendadas", value: "0", color: "yellow" },
            { label: "Propostas Geradas", value: "0", color: "purple" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1a1a26] border border-[#2a2a3a] rounded-lg p-4"
            >
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className={`text-2xl font-bold text-${stat.color}-400`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Funnel Stages */}
        <div className="bg-[#1a1a26] border border-[#2a2a3a] rounded-lg p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Funil Ativo</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              "Mapeada",
              "Enriquecida",
              "Abordagem",
              "Respondeu",
              "Qualificada",
              "Reunião",
              "Diagnóstico",
              "Proposta",
              "Follow-up",
              "Ganha",
              "Perdida",
              "Reciclagem",
            ].map((stage, i) => (
              <div
                key={stage}
                className="flex-shrink-0 bg-[#12121a] border border-[#2a2a3a] rounded-lg p-3 min-w-[120px]"
              >
                <p className="text-xs text-gray-400 mb-1">Etapa {String(i + 1).padStart(2, "0")}</p>
                <p className="text-sm font-medium text-white">{stage}</p>
                <p className="text-lg font-bold text-blue-400 mt-1">0</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
