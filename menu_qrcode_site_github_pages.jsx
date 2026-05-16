export default function MenuSite() {
  const categories = [
    {
      title: 'Caipirinhas',
      items: [
        {
          name: 'Clássica Limão',
          description: 'Cachaça artesanal, limão fresco e açúcar.',
          price: 'R$ 25'
        },
        {
          name: 'Morango Tropical',
          description: 'Morango, hortelã e vodka premium.',
          price: 'R$ 32'
        },
        {
          name: 'Kiwi Energy',
          description: 'Kiwi, limão siciliano e gelo triturado.',
          price: 'R$ 34'
        }
      ]
    },
    {
      title: 'Drinks Autorais',
      items: [
        {
          name: 'Brazilian Vibes',
          description: 'Gin tropical, manga e espuma cítrica.',
          price: 'R$ 38'
        },
        {
          name: 'Santo Sunset',
          description: 'Rum escuro, maracujá e canela defumada.',
          price: 'R$ 36'
        }
      ]
    },
    {
      title: 'Comidas',
      items: [
        {
          name: 'Burger Artesanal',
          description: '180g de blend bovino com cheddar e bacon.',
          price: 'R$ 42'
        },
        {
          name: 'Batata Supreme',
          description: 'Batata crocante com molho da casa.',
          price: 'R$ 24'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-black tracking-tight uppercase">
            Santo Hostel
          </h1>

          <p className="text-zinc-400 mt-4 text-lg">
            Drinks • Food • Vibes
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <section
              key={category.title}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-6 text-yellow-400">
                {category.title}
              </h2>

              <div className="space-y-5">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="border-b border-zinc-800 pb-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-semibold text-lg">
                        {item.name}
                      </h3>

                      <span className="font-bold text-yellow-400 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="text-center mt-14 text-zinc-500 text-sm">
          Rua Padre Carvalho, 666 • Pinheiros • São Paulo
        </footer>
      </div>
    </div>
  )
}

/*
PASSO A PASSO PARA PUBLICAR

1. Crie uma conta no GitHub
https://github.com

2. Crie um novo repositório
Exemplo:
menu-santo-hostel

3. Entre em:
https://vercel.com

4. Faça login com GitHub

5. Clique em:
New Project

6. Selecione o repositório

7. Clique em Deploy

8. Após publicar, copie o link gerado
Exemplo:
https://menu-santo-hostel.vercel.app

9. Gere um QR Code usando:
https://www.qr-code-generator.com

10. Imprima o QR Code nas mesas ou recepção.
*/
