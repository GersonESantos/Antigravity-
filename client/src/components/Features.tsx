import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Target, PieChart, Shield, Zap } from 'lucide-react';

const features = [
    {
        icon: <DollarSign className="w-8 h-8 text-primary" />,
        title: "Controle Financeiro Total",
        description: "Gerencie Contas a Pagar e Receber com precisão milimétrica. Nunca mais perca um prazo ou esqueça uma cobrança."
    },
    {
        icon: <Target className="w-8 h-8 text-secondary" />,
        title: "Gestão de Metas",
        description: "Defina objetivos claros e acompanhe o progresso em tempo real. Transforme sonhos em planos executáveis."
    },
    {
        icon: <PieChart className="w-8 h-8 text-blue-400" />,
        title: "Visão Estratégica",
        description: "Dashboards automáticos que mostram a saúde do seu negócio. Tome decisões baseadas em dados, não em achismos."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-green-400" />,
        title: "Fluxo de Caixa Inteligente",
        description: "Previsibilidade financeira para crescer com segurança. Saiba exatamente quanto você terá no caixa mês que vem."
    },
    {
        icon: <Shield className="w-8 h-8 text-purple-400" />,
        title: "Segurança de Dados",
        description: "Sua planilha é sua. Dados locais, sem mensalidades de SaaS, sem risco de vazamento na nuvem de terceiros."
    },
    {
        icon: <Zap className="w-8 h-8 text-yellow-400" />,
        title: "Automação Avançada",
        description: "Fórmulas e scripts otimizados para economizar seu tempo. Menos digitação, mais análise."
    }
];

const Features = () => {
    return (
        <section className="py-20 bg-dark-lighter relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-5xl font-bold mb-4"
                    >
                        Tudo o que sua empresa precisa
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto"
                    >
                        Uma ferramenta completa para substituir sistemas caros e complexos. Simplicidade e poder em um só lugar.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark p-8 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group hover:shadow-lg hover:shadow-primary/10"
                        >
                            <div className="mb-6 p-4 bg-dark-lighter rounded-lg inline-block group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
