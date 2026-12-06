const ATOS = [
  {
    "ano": 1986,
    "tipo": "Lei",
    "numero": "7.498/1986",
    "titulo": "Lei do Exercício Profissional da Enfermagem",
    "categoria": "Legislação profissional",
    "situacao": "Vigente",
    "url": "https://www.planalto.gov.br/ccivil_03/leis/l7498.htm",
    "ementa": "Dispõe sobre a regulamentação do exercício da Enfermagem e dá outras providências."
  },
  {
    "ano": 1987,
    "tipo": "Decreto",
    "numero": "94.406/1987",
    "titulo": "Regulamenta a Lei nº 7.498/1986",
    "categoria": "Legislação profissional",
    "situacao": "Vigente",
    "url": "https://cofen.gov.br/decreto-n-9440687/",
    "ementa": "Regulamenta a Lei nº 7.498, de 25 de junho de 1986."
  },
  {
    "ano": 2005,
    "tipo": "Resolução",
    "numero": "303/2005",
    "titulo": "Responsabilidade técnica pelo Plano de Gerenciamento de Resíduos de Serviços de Saúde",
    "categoria": "Responsabilidade Técnica",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resoluo-cofen-3032005/",
    "ementa": "Dispõe sobre a autorização para o Enfermeiro assumir a coordenação como Responsável Técnico do PGRSS."
  },
  {
    "ano": 2009,
    "tipo": "Resolução",
    "numero": "358/2009",
    "titulo": "Sistematização da Assistência de Enfermagem e implementação do Processo de Enfermagem",
    "categoria": "Processo de Enfermagem",
    "situacao": "Revogada",
    "url": "https://www.cofen.gov.br/resoluo-cofen-3582009/",
    "ementa": "Marco normativo histórico, revogado pela Resolução Cofen nº 736/2024."
  },
  {
    "ano": 2012,
    "tipo": "Resolução",
    "numero": "429/2012",
    "titulo": "Registro das ações profissionais no prontuário do paciente e em outros documentos próprios da Enfermagem",
    "categoria": "Processo de Enfermagem e registros",
    "situacao": "Revogada",
    "url": "https://www.cofen.gov.br/resoluo-cofen-n-4292012/",
    "ementa": "Norma histórica revogada pela Resolução Cofen nº 754/2024."
  },
  {
    "ano": 2016,
    "tipo": "Resolução",
    "numero": "514/2016",
    "titulo": "Guia de Recomendações para os registros de Enfermagem no prontuário do paciente",
    "categoria": "Processo de Enfermagem e registros",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao--cofen-no-05142016/",
    "ementa": "Aprova o Guia de Recomendações para os registros de Enfermagem."
  },
  {
    "ano": 2017,
    "tipo": "Resolução",
    "numero": "557/2017",
    "titulo": "Participação da equipe de Enfermagem na aspiração de vias aéreas",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-05572017/",
    "ementa": "Normatiza a atuação da equipe de Enfermagem no procedimento de aspiração de vias aéreas."
  },
  {
    "ano": 2017,
    "tipo": "Resolução",
    "numero": "564/2017",
    "titulo": "Código de Ética dos Profissionais de Enfermagem",
    "categoria": "Ética profissional",
    "situacao": "Conferir alterações posteriores",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-5642017/",
    "ementa": "Aprova o Código de Ética dos Profissionais de Enfermagem."
  },
  {
    "ano": 2018,
    "tipo": "Resolução",
    "numero": "581/2018",
    "titulo": "Procedimentos para Registro de Títulos de Pós-Graduação Lato e Stricto Sensu concedidos a Enfermeiros e lista das especialidades",
    "categoria": "Especialidades profissionais",
    "situacao": "Conferir alterações posteriores",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-581-2018/",
    "ementa": "Inclui especialidades relacionadas à Urgência e Emergência."
  },
  {
    "ano": 2020,
    "tipo": "Resolução",
    "numero": "639/2020",
    "titulo": "Competências do Enfermeiro no cuidado aos pacientes em ventilação mecânica",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-639-2020_79633.html",
    "ementa": "Dispõe sobre as competências do Enfermeiro no cuidado aos pacientes em ventilação mecânica no ambiente extra e intra-hospitalar."
  },
  {
    "ano": 2020,
    "tipo": "Resolução",
    "numero": "641/2020",
    "titulo": "Utilização de dispositivos extraglóticos e outros procedimentos para acesso à via aérea",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-641-2020/",
    "ementa": "Normatiza a utilização de dispositivos extraglóticos e outros procedimentos em situações de urgência e emergência."
  },
  {
    "ano": 2020,
    "tipo": "Resolução",
    "numero": "648/2020",
    "titulo": "Punção intraóssea em adultos e crianças em situações de urgência e emergência",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-648-2020/",
    "ementa": "Dispõe sobre a capacitação e atuação do Enfermeiro na realização da punção intraóssea."
  },
  {
    "ano": 2020,
    "tipo": "Resolução",
    "numero": "653/2020",
    "titulo": "Identificação de morte óbvia por profissionais de Enfermagem no APH móvel",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-653-2020/",
    "ementa": "Normatiza a atuação dos profissionais de Enfermagem na identificação de morte óbvia em serviços de APH móvel."
  },
  {
    "ano": 2020,
    "tipo": "Resolução",
    "numero": "656/2020",
    "titulo": "Atuação do Enfermeiro na assistência direta e no gerenciamento do APH móvel e inter-hospitalar em veículo aéreo",
    "categoria": "Urgência e Emergência",
    "situacao": "Alterada",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-656-2020/",
    "ementa": "Dispõe sobre a atuação do Enfermeiro no atendimento pré-hospitalar móvel e inter-hospitalar em veículo aéreo."
  },
  {
    "ano": 2021,
    "tipo": "Resolução",
    "numero": "660/2021",
    "titulo": "Altera a Resolução Cofen nº 656/2020",
    "categoria": "Urgência e Emergência",
    "situacao": "Ato modificador",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-660-2021/",
    "ementa": "Altera disposições relativas à atuação do Enfermeiro no serviço aeromédico."
  },
  {
    "ano": 2021,
    "tipo": "Resolução",
    "numero": "661/2021",
    "titulo": "Participação da equipe de Enfermagem na atividade de Classificação de Risco",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-661-2021/",
    "ementa": "Atualiza e estabelece critérios para a atuação da equipe de Enfermagem na classificação de risco."
  },
  {
    "ano": 2021,
    "tipo": "Resolução",
    "numero": "679/2021",
    "titulo": "Realização de ultrassonografia à beira do leito e no ambiente pré-hospitalar por Enfermeiro",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-679-2021/",
    "ementa": "Normatiza a realização de ultrassonografia à beira do leito e no ambiente pré-hospitalar por Enfermeiro."
  },
  {
    "ano": 2022,
    "tipo": "Resolução",
    "numero": "688/2022",
    "titulo": "Diretrizes assistenciais e administração de medicamentos no SBV e reconhecimento do SIV",
    "categoria": "Urgência e Emergência",
    "situacao": "Suspensa judicialmente conforme informação institucional consultada; revalidar",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-688-2022/",
    "ementa": "Ato relacionado à atuação da equipe de Enfermagem no Suporte Básico e Intermediário de Vida."
  },
  {
    "ano": 2022,
    "tipo": "Resolução",
    "numero": "689/2022",
    "titulo": "Atuação da equipe de Enfermagem no cumprimento de prescrições à distância por meios eletrônicos",
    "categoria": "Prática profissional e telessaúde",
    "situacao": "Conferir alterações posteriores",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-689-2022/",
    "ementa": "Normatiza o cumprimento de prescrições à distância por meios eletrônicos."
  },
  {
    "ano": 2022,
    "tipo": "Resolução",
    "numero": "704/2022",
    "titulo": "Atuação da equipe de Enfermagem na utilização de equipamentos de desfibrilação",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-704-2022/",
    "ementa": "Normatiza a atuação da equipe de Enfermagem na utilização de equipamentos de desfibrilação."
  },
  {
    "ano": 2022,
    "tipo": "Resolução",
    "numero": "713/2022",
    "titulo": "Atuação da Enfermagem no APH móvel terrestre e aquaviário e na Central de Regulação das Urgências",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-713-2022/",
    "ementa": "Atualiza a norma de atuação dos profissionais de Enfermagem no Atendimento Pré-Hospitalar Móvel Terrestre e Aquaviário."
  },
  {
    "ano": 2023,
    "tipo": "Resolução",
    "numero": "722/2023",
    "titulo": "Atuação da Enfermagem em áreas de risco e/ou de difícil acesso no APH",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-722-2023/",
    "ementa": "Dispõe sobre a atuação dos profissionais de Enfermagem integrantes das equipes de APH em áreas de risco e/ou de difícil acesso."
  },
  {
    "ano": 2023,
    "tipo": "Resolução",
    "numero": "723/2023",
    "titulo": "Utilização da Escala de Coma de Glasgow por profissionais de Enfermagem no APH móvel",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-723-2023/",
    "ementa": "Normatiza a utilização da Escala de Coma de Glasgow pelos profissionais de Enfermagem no APH móvel."
  },
  {
    "ano": 2023,
    "tipo": "Resolução",
    "numero": "727/2023",
    "titulo": "Anotação de Responsabilidade Técnica pelo Serviço de Enfermagem e atribuições do ERT",
    "categoria": "Responsabilidade Técnica",
    "situacao": "Revogada pela Resolução Cofen nº 782/2025",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-727-de-27-de-setembro-de-2023/",
    "ementa": "Norma anterior sobre concessão, renovação e cancelamento da ART e atribuições do Enfermeiro Responsável Técnico."
  },
  {
    "ano": 2024,
    "tipo": "Resolução",
    "numero": "736/2024",
    "titulo": "Implementação do Processo de Enfermagem em todo contexto socioambiental onde ocorre o cuidado",
    "categoria": "Processo de Enfermagem",
    "situacao": "Referência normativa atual; conferir alterações",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-736-de-17-de-janeiro-de-2024/",
    "ementa": "Dispõe sobre a implementação do Processo de Enfermagem em todo contexto socioambiental onde ocorre o cuidado de Enfermagem."
  },
  {
    "ano": 2024,
    "tipo": "Resolução",
    "numero": "746/2024",
    "titulo": "Procedimentos de Enfermagem na contenção mecânica de pacientes",
    "categoria": "Urgência e Emergência",
    "situacao": "Conferir vigência",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-746-de-20-de-marco-de-2024/",
    "ementa": "Normatiza os procedimentos de Enfermagem na contenção mecânica de pacientes."
  },
  {
    "ano": 2024,
    "tipo": "Resolução",
    "numero": "754/2024",
    "titulo": "Uso do prontuário eletrônico e plataformas digitais no âmbito da Enfermagem",
    "categoria": "Processo de Enfermagem e registros",
    "situacao": "Referência atual; conferir alterações",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-754-de-16-de-maio-de-2024/",
    "ementa": "Normatiza o uso do prontuário eletrônico e plataformas digitais, incluindo registros inerentes ao processo de cuidar."
  },
  {
    "ano": 2025,
    "tipo": "Resolução",
    "numero": "782/2025",
    "titulo": "Anotação de Responsabilidade Técnica de Enfermagem e atribuições do Enfermeiro Responsável Técnico",
    "categoria": "Responsabilidade Técnica",
    "situacao": "Referência normativa atual; conferir alterações posteriores",
    "url": "https://www.cofen.gov.br/resolucao-cofen-no-782-de-02-de-julho-de-2025/",
    "ementa": "Dispõe sobre concessão, renovação e cancelamento do registro da ART de Enfermagem e atribuições do ERT."
  },
  {
    "ano": 2022,
    "tipo": "Parecer de Câmara Técnica",
    "numero": "0055/2022",
    "titulo": "Administração de ácido tranexâmico em ambulância de Suporte Básico de Vida",
    "categoria": "Pareceres e orientações técnicas",
    "situacao": "Parecer; verificar alcance e atualidade",
    "url": "https://www.cofen.gov.br/parecer-de-camara-tecnica-no-0055-2022-conue-ctln-cofen/",
    "ementa": "Consulta sobre legalidade da administração de ácido tranexâmico por profissionais de Enfermagem em ambulância de SBV."
  },
  {
    "ano": 2023,
    "tipo": "Parecer de Câmara Técnica",
    "numero": "1/2023",
    "titulo": "Aplicação da Escala de Coma de Glasgow pelos profissionais de Enfermagem no APH móvel",
    "categoria": "Pareceres e orientações técnicas",
    "situacao": "Parecer; verificar alcance e atualidade",
    "url": "https://www.cofen.gov.br/parecer-de-camara-tecnica-no-1-2023-conue-cofen/",
    "ementa": "Analisa o amparo legal para aplicação da Escala de Coma de Glasgow no atendimento pré-hospitalar móvel."
  }
];
