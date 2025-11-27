import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        name: "Carlos Mendes",
        role: "CEO da TechSolutions",
        content: "Essa planilha mudou a forma como enxergo meu caixa. Antes eu vivia no escuro, agora tenho clareza total.",
        rating: 5
    },
    {
        name: "Ana Paula",
        role: "Consultora Financeira",
        content: "Recomendo para todos os meus clientes. É mais prática que muito software caro por aí e totalmente customizável.",
        rating: 5
    },
    {
        name: "Ricardo Silva",
        role: "Dono de E-commerce",
        content: "O controle de metas é sensacional. Consegui bater meu recorde de vendas apenas visualizando melhor os dados.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-dark relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-4">Quem usa, aprova</h2>
                    <p className="text-gray-400">Junte-se a centenas de empresários que assumiram o controle.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-dark-lighter p-8 rounded-2xl border border-gray-800 relative"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                                ))}
                            </div>
                            <p className="text-gray-300 mb-6 italic">"{t.content}"</p>
                            <div>
                                <h4 className="font-bold text-white">{t.name}</h4>
                                <span className="text-sm text-primary">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
