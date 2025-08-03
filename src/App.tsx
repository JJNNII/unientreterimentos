import React, { useState } from 'react';
import { Play, Shield, Smartphone, Headphones, Star, ChevronDown, ChevronUp, Menu, X } from 'lucide-react';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const plans = [
    {
      name: "MK21",
      channels: "971 canais",
      content: "Catálogo básico",
      price: "R$ 25",
      period: "/mês",
      features: ["Canais ao vivo", "Filmes e séries", "Suporte básico", "1 dispositivo"],
      popular: false
    },
    {
      name: "CB6000",
      channels: "1202 canais",
      content: "Catálogo médio",
      price: "R$ 30",
      period: "/mês",
      features: ["Canais ao vivo", "Filmes e séries", "Suporte prioritário", "2 dispositivos"],
      popular: true
    },
    {
      name: "TANNIX",
      channels: "1660 canais",
      content: "Catálogo completo",
      price: "R$ 40",
      period: "/mês",
      features: ["Todos os canais", "Catálogo completo", "Suporte 24h", "3 dispositivos"],
      popular: false
    }
  ];

  const advantages = [
    {
      icon: <Play className="w-8 h-8" />,
      title: "Mais de 1600 canais",
      description: "Os melhores canais nacionais e internacionais em alta qualidade"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Filmes e séries atualizados",
      description: "Lançamentos e clássicos disponíveis na sua TV"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Suporte 24h",
      description: "Atendimento especializado sempre que precisar"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Qualquer dispositivo",
      description: "TV, celular, tablet, computador - funciona em tudo"
    }
  ];

  const faqs = [
    {
      question: "Como funciona o acesso?",
      answer: "Após a contratação, você recebe um login e senha para acessar nossa plataforma. Instalamos o aplicativo no seu dispositivo e configuramos tudo para você."
    },
    {
      question: "Quais dispositivos funcionam?",
      answer: "Funciona em Smart TV, TV Box, celular Android/iOS, tablet, computador e notebook. Compatível com qualquer dispositivo conectado à internet."
    },
    {
      question: "Posso testar antes de comprar?",
      answer: "Sim! Oferecemos teste gratuito de 24 horas para você conhecer nossa qualidade. Entre em contato pelo WhatsApp para solicitar."
    },
    {
      question: "Tem garantia?",
      answer: "Garantimos 99% de estabilidade. Se não ficar satisfeito nos primeiros 7 dias, devolvemos seu dinheiro sem questionamentos."
    },
    {
      question: "Como é feito o pagamento?",
      answer: "Aceitamos PIX, cartão de crédito e débito. O pagamento é mensal e você pode cancelar quando quiser, sem fidelidade."
    },
    {
      question: "Quantas pessoas podem usar?",
      answer: "Depende do plano escolhido. O MK21 é para 1 dispositivo, CB6000 para 2 dispositivos e TANNIX para 3 dispositivos simultâneos."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const whatsappMessage = (plan?: string) => {
    const baseMessage = "Olá! Gostaria de contratar um plano de streaming.";
    const planMessage = plan ? ` Tenho interesse no plano ${plan}.` : "";
    return encodeURIComponent(baseMessage + planMessage);
  };

  const whatsappNumber = "5511999999999"; // Substitua pelo seu número

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                StreamPro
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition-colors">Início</a>
              <a href="#plans" className="hover:text-purple-400 transition-colors">Planos</a>
              <a href="#advantages" className="hover:text-purple-400 transition-colors">Vantagens</a>
              <a href="#faq" className="hover:text-purple-400 transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">Contato</a>
            </nav>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
            <div className="px-4 py-4 space-y-4">
              <a href="#home" className="block hover:text-purple-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Início</a>
              <a href="#plans" className="block hover:text-purple-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Planos</a>
              <a href="#advantages" className="block hover:text-purple-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Vantagens</a>
              <a href="#faq" className="block hover:text-purple-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <a href="#contact" className="block hover:text-purple-400 transition-colors" onClick={() => setMobileMenuOpen(false)}>Contato</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
              Os melhores conteúdos
              <br />num só lugar
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Mais de 1600 canais, filmes e séries atualizados. 
              <span className="text-purple-400 font-semibold"> Planos a partir de R$25!</span>
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
            >
              Quero meu plano agora
              <Play className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Escolha seu plano ideal
            </h2>
            <p className="text-gray-300 text-lg">Planos flexíveis para todas as necessidades</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? 'border-purple-500 bg-gradient-to-b from-purple-900/20 to-black shadow-lg shadow-purple-500/20'
                    : 'border-gray-700 bg-gradient-to-b from-gray-800/50 to-black hover:border-purple-500/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-full text-sm font-semibold">
                      Mais Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-purple-400 font-semibold mb-1">{plan.channels}</p>
                  <p className="text-gray-400 mb-6">{plan.content}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Shield className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage(plan.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 text-center block ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-purple-500/25'
                      : 'bg-gray-700 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600'
                  }`}
                >
                  Assinar via WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="advantages" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Por que escolher a StreamPro?
            </h2>
            <p className="text-gray-300 text-lg">Qualidade e confiabilidade que você merece</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-b from-gray-800/50 to-black border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
                  {advantage.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{advantage.title}</h3>
                <p className="text-gray-400">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Perguntas Frequentes
            </h2>
            <p className="text-gray-300 text-lg">Tire suas dúvidas sobre nossos serviços</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-700 rounded-lg bg-gradient-to-r from-gray-800/30 to-black overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-800/30 transition-colors"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-purple-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-purple-400" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Pronto para começar?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Fale com um especialista e escolha o melhor plano para você
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            Fale conosco no WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <Play className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              StreamPro
            </span>
          </div>
          <p className="text-gray-400">
            © 2024 StreamPro. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Entretenimento de qualidade para toda família
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;