import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20">
                                Gestão Financeira de Elite
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                                Domine suas Finanças com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Planilha Empresarial Suprema</span>
                            </h1>
                            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                                Controle total de Contas a Pagar, Receber, Metas e Estratégia. Transforme dados em decisões lucrativas com o sistema definitivo para sua empresa.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <button className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
                                    Quero a Minha Planilha
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                                <button className="bg-dark-lighter hover:bg-dark-card text-white font-semibold py-4 px-8 rounded-lg border border-gray-700 transition-all flex items-center justify-center gap-2">
                                    Ver Demonstração
                                </button>
                            </div>

                            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-primary" />
                                    <span>Acesso Vitalício</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-primary" />
                                    <span>Suporte Premium</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual/Mockup */}
                    <div className="lg:w-1/2 w-full perspective-1000">
                        <motion.div
                            initial={{ opacity: 0, rotateX: 20, rotateY: -20, scale: 0.9 }}
                            animate={{ opacity: 1, rotateX: 10, rotateY: -10, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-30 blur-2xl rounded-xl"></div>
                            <div className="relative bg-dark-card border border-gray-700 rounded-xl shadow-2xl overflow-hidden transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-500 ease-out">
                                {/* Mockup Header */}
                                <div className="bg-dark-lighter p-4 border-b border-gray-700 flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <div className="ml-4 h-6 w-64 bg-dark rounded opacity-50"></div>
                                </div>
                                {/* Mockup Body (Abstract Representation of Spreadsheet) */}
                                <div className="p-6 grid grid-cols-4 gap-4">
                                    <div className="col-span-1 h-32 bg-dark-lighter rounded animate-pulse"></div>
                                    <div className="col-span-3 h-32 bg-dark-lighter rounded opacity-50"></div>
                                    <div className="col-span-4 h-48 bg-dark-lighter rounded opacity-75"></div>
                                    <div className="col-span-2 h-24 bg-primary/20 rounded"></div>
                                    <div className="col-span-2 h-24 bg-secondary/20 rounded"></div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
            </div>
        </section>
    );
};

export default Hero;
