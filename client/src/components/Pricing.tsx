import { Check } from 'lucide-react';

const Pricing = () => {
    return (
        <section className="py-20 bg-dark-lighter relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto bg-dark border border-gray-800 rounded-3xl p-8 lg:p-12 shadow-2xl relative">
                    <div className="absolute top-0 right-0 bg-secondary text-dark font-bold py-2 px-6 rounded-bl-2xl rounded-tr-2xl">
                        OFERTA LIMITADA
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Invista no Sucesso da Sua Empresa</h2>
                            <p className="text-gray-400 mb-6">
                                Tenha acesso vitalício à ferramenta que vai transformar sua gestão financeira. Sem mensalidades, sem taxas escondidas.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {[
                                    "Planilha Completa (Contas a Pagar/Receber)",
                                    "Dashboard Estratégico Automático",
                                    "Controle de Metas e KPIs",
                                    "Vídeo-aulas de Treinamento",
                                    "Suporte via WhatsApp",
                                    "Atualizações Gratuitas"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="bg-primary/20 p-1 rounded-full">
                                            <Check className="w-4 h-4 text-primary" />
                                        </div>
                                        <span className="text-gray-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="lg:w-1/2 text-center bg-dark-lighter/50 p-8 rounded-2xl border border-gray-800 w-full">
                            <span className="text-gray-400 text-sm uppercase tracking-wider">Valor Promocional</span>
                            <div className="flex justify-center items-baseline gap-2 mt-2 mb-6">
                                <span className="text-2xl text-gray-500 line-through">R$ 297</span>
                                <span className="text-5xl font-bold text-white">R$ 97</span>
                            </div>
                            <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-primary/25 mb-4">
                                COMPRAR AGORA
                            </button>
                            <p className="text-xs text-gray-500">
                                Pagamento único. Acesso imediato. Garantia de 7 dias.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
