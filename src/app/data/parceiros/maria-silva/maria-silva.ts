import type { Parceiro } from '../../../models/parceiro.model';

/**
 * `mariaSilva`
 *
 * Maria Silva: bordado e personalização de enxovais.
 */
export const mariaSilva: Parceiro = {
    slug: 'maria-silva',
    nome: 'Maria Silva',
    grupo: 'artesaos',
    oficio: 'Bordado e personalização de enxovais',
    cidade: 'Barueri - SP',
    desde: 2014,
    resumo: 'Bordadeira há 12 anos, cria e personaliza enxovais de bebê, toalhas e panos de prato com bordado, aplicação e muito capricho.',
    apresentacao: [
        'Maria borda há 12 anos e transforma enxovais do dia a dia em peças personalizadas. No seu ateliê, faz fraldas de pano bordadas, toalhas de banho e panos de prato, muitas vezes com o nome de quem vai receber a peça.',
        'O trabalho passa pela máquina de costura e pelo acabamento manual, com atenção aos detalhes: fitas, rendas e desenhos escolhidos a cada encomenda. Uma peça leva de 3 a 4 dias para ficar pronta.',
        'Para Maria, o artesanato é uma fonte de renda extra e de aprendizado contínuo. Ela faz cursos de artesanato no CRAS de Barueri. A divulgação ainda acontece pelo WhatsApp e por indicação de conhecidos, e a vitrine é uma forma de mostrar o trabalho para mais gente.',
    ],
    retrato: '/imagens/parceiros/maria-silva/retrato.jpg',
    obras: [
        {
            titulo: 'Enxoval de bebê personalizado',
            descricao:
                'Fralda de pano e toalhas com bordado e aplicação, personalizadas com o nome do bebê e acabamento em renda e fita.',
            imagem: '/imagens/parceiros/maria-silva/obra-1.jpg',
        },
        {
            titulo: 'Pano de prato com aplicação',
            descricao:
                'Pano de prato decorado com aplicação de tecido estampado, renda e costura delicada. Uma peça para presentear ou usar na cozinha.',
            imagem: '/imagens/parceiros/maria-silva/obra-2.jpg',
        },
        {
            titulo: 'Kit de banho para bebê',
            descricao:
                'Conjunto de toalhas de banho com barra bordada, laços de fita e renda, personalizadas com os nomes dos bebês.',
            imagem: '/imagens/parceiros/maria-silva/obra-3.jpg',
        },
        {
            titulo: 'Pano de prato com ilustração',
            descricao:
                'Pano de prato com bordado e aplicação de uma ilustração infantil, pensado para ser um presente cheio de significado.',
            imagem: '/imagens/parceiros/maria-silva/obra-4.jpg',
        },
        {
            titulo: 'Toalha de banho personalizada',
            descricao:
                'Toalha de banho vermelha com estrela em aplicação de tecido e o nome bordado em branco, entre faixas de fita metalizada. Uma peça feita para presentear com o nome de quem vai receber.',
            imagem: '/imagens/parceiros/maria-silva/obra-5.jpg',
        },
        {
            titulo: 'Kit de toalhas para casal',
            descricao:
                'Conjunto de três toalhas personalizadas com corações bordados em dourado, a palavra "Love" e os nomes do casal. Pensado para presentear em casamento, noivado ou datas especiais.',
            imagem: '/imagens/parceiros/maria-silva/obra-6.jpg',
        },
        {
            titulo: 'Toalha com ilustração de professora',
            descricao:
                'Toalha rosa com ilustração bordada de professora de pilates, acompanhada de flores e do nome da pessoa, finalizada com barra de renda. Uma peça descontraída para quem quer se manter em forma.',
            imagem: '/imagens/parceiros/maria-silva/obra-7.jpg',
        },
    ],
    faixaDePreco: 'R$ 20 a R$ 80',
    tempoDeProducao: '3 a 4 dias por peça',
    encomenda:
        'As peças são feitas sob encomenda, com nome, tema e cores escolhidos por quem encomenda. O contato é pelo WhatsApp e o prazo é combinado caso a caso.',
    materiais: ['Fralda de pano', 'Pano de prato', 'Toalhas', 'Linhas', 'Fitas e rendas'],
    tecnicas: ['Bordado', 'Aplicação', 'Costura', 'Personalização com nome'],
    contato: {
        whatsapp: '<REMOVIDO POR PRIVACIDADE>',
        whatsappMensagem:
            'Olá, Maria! Vi seu trabalho na Vitrine Barueri e gostaria de saber mais sobre as peças.',
    },
};
