const participantes = [
    { numero: "0001", nome: "ANTONYO WALDO CARDOSO BARBOSA", turma: "1º Ano A" },
    { numero: "0002", nome: "ANTONYO WALDO CARDOSO BARBOSA", turma: "1º Ano A" },

    { numero: "0003", nome: "ARTHUR CABRAL SANDRES", turma: "1º Ano A" },
    { numero: "0004", nome: "ARTHUR CABRAL SANDRES", turma: "1º Ano A" },

    { numero: "0005", nome: "ARTHUR DIAS MORAES", turma: "1º Ano A" },
    { numero: "0006", nome: "ARTHUR DIAS MORAES", turma: "1º Ano A" },

    { numero: "0007", nome: "ARTHUR PEREIRA DOS SANTOS", turma: "1º Ano A" },
    { numero: "0008", nome: "ARTHUR PEREIRA DOS SANTOS", turma: "1º Ano A" },

    { numero: "0009", nome: "AYLLA VANESSA SIQUEIRA RODRIGUES", turma: "1º Ano A" },
    { numero: "0010", nome: "AYLLA VANESSA SIQUEIRA RODRIGUES", turma: "1º Ano A" },

    { numero: "0011", nome: "BRYAN MIGUEL SERRÃO MALCHER", turma: "1º Ano A" },
    { numero: "0012", nome: "BRYAN MIGUEL SERRÃO MALCHER", turma: "1º Ano A" },

    { numero: "0013", nome: "CALEB VINICIUS CARDOSO DA COSTA", turma: "1º Ano A" },
    { numero: "0014", nome: "CALEB VINICIUS CARDOSO DA COSTA", turma: "1º Ano A" },

    { numero: "0015", nome: "DAVI LUCAS VASCONCELOS PINHEIRO", turma: "1º Ano A" },
    { numero: "0016", nome: "DAVI LUCAS VASCONCELOS PINHEIRO", turma: "1º Ano A" },

    { numero: "0017", nome: "DOUGLAS FELIPE GONÇALVES FERREIRA", turma: "1º Ano A" },
    { numero: "0018", nome: "DOUGLAS FELIPE GONÇALVES FERREIRA", turma: "1º Ano A" },

    { numero: "0019", nome: "ELOANNY DE SOUZA FERREIRA", turma: "1º Ano A" },
    { numero: "0020", nome: "ELOANNY DE SOUZA FERREIRA", turma: "1º Ano A" },

    { numero: "0021", nome: "EMANUELLY ESTER SOUZA DA SILVA", turma: "1º Ano A" },
    { numero: "0022", nome: "EMANUELLY ESTER SOUZA DA SILVA", turma: "1º Ano A" },

    { numero: "0023", nome: "ESTER HADASSA PINHEIRO SILVA", turma: "1º Ano A" },
    { numero: "0024", nome: "ESTER HADASSA PINHEIRO SILVA", turma: "1º Ano A" },

    { numero: "0025", nome: "JHULIA SOPHIA FERREIRA DA SILVA", turma: "1º Ano A" },
    { numero: "0026", nome: "JHULIA SOPHIA FERREIRA DA SILVA", turma: "1º Ano A" },

    { numero: "0027", nome: "JOÃO GABRIEL GAMA DA SILVA", turma: "1º Ano A" },
    { numero: "0028", nome: "JOÃO GABRIEL GAMA DA SILVA", turma: "1º Ano A" },

    { numero: "0029", nome: "KELLYSSON HENRIQUE BELEM VIEIRA", turma: "1º Ano A" },
    { numero: "0030", nome: "KELLYSSON HENRIQUE BELEM VIEIRA", turma: "1º Ano A" },

    { numero: "0031", nome: "LETICIA TAVARES MAUES", turma: "1º Ano A" },
    { numero: "0032", nome: "LETICIA TAVARES MAUES", turma: "1º Ano A" },

    { numero: "0033", nome: "LIANDRA SOPHIA LIMA GUIMARÃES", turma: "1º Ano A" },
    { numero: "0034", nome: "LIANDRA SOPHIA LIMA GUIMARÃES", turma: "1º Ano A" },

    { numero: "0035", nome: "MAITÊ SANTOS DA SILVA", turma: "1º Ano A" },
    { numero: "0036", nome: "MAITÊ SANTOS DA SILVA", turma: "1º Ano A" },

    { numero: "0037", nome: "MARCELLY MAITÊ PANTOJA DA SILVA", turma: "1º Ano A" },
    { numero: "0038", nome: "MARCELLY MAITÊ PANTOJA DA SILVA", turma: "1º Ano A" },

    { numero: "0039", nome: "MARIA ELOAH RIBEIRO CARNEIRO", turma: "1º Ano A" },
    { numero: "0040", nome: "MARIA ELOAH RIBEIRO CARNEIRO", turma: "1º Ano A" },

    { numero: "0041", nome: "MIGUEL FARIAS RODRIGUES", turma: "1º Ano A" },
    { numero: "0042", nome: "MIGUEL FARIAS RODRIGUES", turma: "1º Ano A" },

    { numero: "0043", nome: "NICOLE LIZ MORAIS RODRIGUES", turma: "1º Ano A" },
    { numero: "0044", nome: "NICOLE LIZ MORAIS RODRIGUES", turma: "1º Ano A" },

    { numero: "0045", nome: "RIQUELME JOSE DA SILVA BARROS", turma: "1º Ano A" },
    { numero: "0046", nome: "RIQUELME JOSE DA SILVA BARROS", turma: "1º Ano A" },

    { numero: "0047", nome: "SAMUEL PEREIRA FERREIRA", turma: "1º Ano A" },
    { numero: "0048", nome: "SAMUEL PEREIRA FERREIRA", turma: "1º Ano A" },

    { numero: "0049", nome: "STELLA VITÓRIA MAUÉS DA SILVA", turma: "1º Ano A" },
    { numero: "0050", nome: "STELLA VITÓRIA MAUÉS DA SILVA", turma: "1º Ano A" },

    { numero: "0051", nome: "WILLIAM GABRIEL FERREIRA MARTINS", turma: "1º Ano A" },
    { numero: "0052", nome: "WILLIAM GABRIEL FERREIRA MARTINS", turma: "1º Ano A" },

    { numero: "0171", nome: "ALERRANDRO OLIVEIRA OLIVEIRA", turma: "1º Ano B" },
    { numero: "0170", nome: "ALERRANDRO OLIVEIRA OLIVEIRA", turma: "1º Ano B" },

    { numero: "0791", nome: "ANALU FERREIRA DA SILVA", turma: "1º Ano B" },
    { numero: "0790", nome: "ANALU FERREIRA DA SILVA", turma: "1º Ano B" },

    { numero: "0788", nome: "ARIELLY FONSECA RODRIGUES", turma: "1º Ano B" },
    { numero: "0789", nome: "ARIELLY FONSECA RODRIGUES", turma: "1º Ano B" },

    { numero: "0793", nome: "ARLEY DANIEL MELO DE ALCANTARA", turma: "1º Ano B" },
    { numero: "0792", nome: "ARLEY DANIEL MELO DE ALCANTARA", turma: "1º Ano B" },

    { numero: "0173", nome: "ARTUR GABRIEL PANTOJA DE MOURA", turma: "1º Ano B" },
    { numero: "0172", nome: "ARTUR GABRIEL PANTOJA DE MOURA", turma: "1º Ano B" },

    { numero: "0175", nome: "CECILIA RODRIGUES FERREIRA MACIEL", turma: "1º Ano B" },
    { numero: "0174", nome: "CECILIA RODRIGUES FERREIRA MACIEL", turma: "1º Ano B" },

    { numero: "0177", nome: "DANNILO JOSE RODRIGUES FERREIRA", turma: "1º Ano B" },
    { numero: "0176", nome: "DANNILO JOSE RODRIGUES FERREIRA", turma: "1º Ano B" },

    { numero: "0179", nome: "DANYLO ALBUQUERQUE RODRIGUES", turma: "1º Ano B" },
    { numero: "0178", nome: "DANYLO ALBUQUERQUE RODRIGUES", turma: "1º Ano B" },

    { numero: "0800", nome: "DAVI LUIZ QUARESMA E SILVA", turma: "1º Ano B" },
    { numero: "0583", nome: "DAVI LUIZ QUARESMA E SILVA", turma: "1º Ano B" },

    { numero: "0799", nome: "EDUARDO HENRIQUE DA CRUZ COSTA", turma: "1º Ano B" },
    { numero: "0798", nome: "EDUARDO HENRIQUE DA CRUZ COSTA", turma: "1º Ano B" },

    { numero: "0797", nome: "EMILLY BITENCOURT GOMES", turma: "1º Ano B" },
    { numero: "0796", nome: "EMILLY BITENCOURT GOMES", turma: "1º Ano B" },

    { numero: "0795", nome: "ENRICO DA SILVA AZEVEDO", turma: "1º Ano B" },
    { numero: "0794", nome: "ENRICO DA SILVA AZEVEDO", turma: "1º Ano B" },

    { numero: "0181", nome: "GABRIEL LAYON MESQUITA FONSECA PEREIRA", turma: "1º Ano B" },
    { numero: "0180", nome: "GABRIEL LAYON MESQUITA FONSECA PEREIRA", turma: "1º Ano B" },

    { numero: "0183", nome: "GABRIELA VITÓRIA ALEXANDRE QUARESMA", turma: "1º Ano B" },
    { numero: "0182", nome: "GABRIELA VITÓRIA ALEXANDRE QUARESMA", turma: "1º Ano B" },

    { numero: "0185", nome: "GAEL LOHAN SILVA LOBATO", turma: "1º Ano B" },
    { numero: "0184", nome: "GAEL LOHAN SILVA LOBATO", turma: "1º Ano B" },

    { numero: "0187", nome: "HELOISA DA SILVA MOTA", turma: "1º Ano B" },
    { numero: "0186", nome: "HELOISA DA SILVA MOTA", turma: "1º Ano B" },

    { numero: "0189", nome: "HENRIQUE LOPES E PINHEIRO", turma: "1º Ano B" },
    { numero: "0188", nome: "HENRIQUE LOPES E PINHEIRO", turma: "1º Ano B" },

    { numero: "0191", nome: "LAIS MARGALHO RIBEIRO", turma: "1º Ano B" },
    { numero: "0190", nome: "LAIS MARGALHO RIBEIRO", turma: "1º Ano B" },

    { numero: "0193", nome: "LANNA VALENTINA QUARESMA NUNES", turma: "1º Ano B" },
    { numero: "0192", nome: "LANNA VALENTINA QUARESMA NUNES", turma: "1º Ano B" },

    { numero: "0195", nome: "MANUEL QUEIROZ DA SILVA NETO", turma: "1º Ano B" },
    { numero: "0194", nome: "MANUEL QUEIROZ DA SILVA NETO", turma: "1º Ano B" },

    { numero: "0197", nome: "RAVY JOSÉ DE CASTILHO QUARESMA", turma: "1º Ano B" },
    { numero: "0196", nome: "RAVY JOSÉ DE CASTILHO QUARESMA", turma: "1º Ano B" },

    { numero: "0199", nome: "RAYAN GABRIEL RODRIGUES E RODRIGUES", turma: "1º Ano B" },
    { numero: "0198", nome: "RAYAN GABRIEL RODRIGUES E RODRIGUES", turma: "1º Ano B" },

    { numero: "0201", nome: "RIAN RICHARD BARREIRINHAS DOS SANTOS", turma: "1º Ano B" },
    { numero: "0200", nome: "RIAN RICHARD BARREIRINHAS DOS SANTOS", turma: "1º Ano B" },

    { numero: "0203", nome: "WYLLIAM DE JESUS NUNES DOS SANTOS", turma: "1º Ano B" },
    { numero: "0202", nome: "WYLLIAM DE JESUS NUNES DOS SANTOS", turma: "1º Ano B" },

    { numero: "0205", nome: "YARLEY GONÇALVES CARDOSO", turma: "1º Ano B" },
    { numero: "0204", nome: "YARLEY GONÇALVES CARDOSO", turma: "1º Ano B" },

     { numero: "0422", nome: "AGNES RAFAELY BALIEIRO SANTOS", turma: "1º Ano C" },
    { numero: "0421", nome: "AGNES RAFAELY BALIEIRO SANTOS", turma: "1º Ano C" },

    { numero: "0424", nome: "ALANA GABRIELLY LOBATO GONÇALVES", turma: "1º Ano C" },
    { numero: "0423", nome: "ALANA GABRIELLY LOBATO GONÇALVES", turma: "1º Ano C" },

    { numero: "0426", nome: "ALICE CARVALHO FERREIRA", turma: "1º Ano C" },
    { numero: "0425", nome: "ALICE CARVALHO FERREIRA", turma: "1º Ano C" },

    { numero: "0358", nome: "ALICIA SOPHIA DA SILVA CARVALHO", turma: "1º Ano C" },
    { numero: "0357", nome: "ALICIA SOPHIA DA SILVA CARVALHO", turma: "1º Ano C" },

    { numero: "0355", nome: "ANTENOR BITENCOURT VILHENA", turma: "1º Ano C" },
    { numero: "0356", nome: "ANTENOR BITENCOURT VILHENA", turma: "1º Ano C" },

    { numero: "0353", nome: "ANTHONNY GUILHERME SACRAMENTO ALMEIDA", turma: "1º Ano C" },
    { numero: "0354", nome: "ANTHONNY GUILHERME SACRAMENTO ALMEIDA", turma: "1º Ano C" },

    { numero: "0352", nome: "ARIANY VITORIA COSTA DOS SANTOS", turma: "1º Ano C" },
    { numero: "0351", nome: "ARIANY VITORIA COSTA DOS SANTOS", turma: "1º Ano C" },

    { numero: "0360", nome: "DAVI GABRIEL BAIA FERREIRA", turma: "1º Ano C" },
    { numero: "0359", nome: "DAVI GABRIEL BAIA FERREIRA", turma: "1º Ano C" },

    { numero: "0350", nome: "ELISE SILVA MORAES", turma: "1º Ano C" },
    { numero: "0349", nome: "ELISE SILVA MORAES", turma: "1º Ano C" },

    { numero: "0348", nome: "ELOISE DANIELLY FERREIRA FERREIRA", turma: "1º Ano C" },
    { numero: "0347", nome: "ELOISE DANIELLY FERREIRA FERREIRA", turma: "1º Ano C" },

    { numero: "0362", nome: "HELOISA VILHENA RODRIGUES", turma: "1º Ano C" },
    { numero: "0361", nome: "HELOISA VILHENA RODRIGUES", turma: "1º Ano C" },

    { numero: "0364", nome: "HENZO GABRIEL COSTA RODRIGUES", turma: "1º Ano C" },
    { numero: "0363", nome: "HENZO GABRIEL COSTA RODRIGUES", turma: "1º Ano C" },

    { numero: "0346", nome: "ISABELLA FERREIRA SILVA", turma: "1º Ano C" },
    { numero: "0345", nome: "ISABELLA FERREIRA SILVA", turma: "1º Ano C" },

    { numero: "0321", nome: "JANAINE NICOLE MORAES PEREIRA", turma: "1º Ano C" },
    { numero: "0320", nome: "JANAINE NICOLE MORAES PEREIRA", turma: "1º Ano C" },

    { numero: "0323", nome: "JOHN ESTEVÃO CARVALHO BARARUÁ", turma: "1º Ano C" },
    { numero: "0322", nome: "JOHN ESTEVÃO CARVALHO BARARUÁ", turma: "1º Ano C" },

    { numero: "0325", nome: "JULIANA VILHENA PEREIRA", turma: "1º Ano C" },
    { numero: "0324", nome: "JULIANA VILHENA PEREIRA", turma: "1º Ano C" },

    { numero: "0327", nome: "LIVIA SOPHIA DOS SANTOS CORREA", turma: "1º Ano C" },
    { numero: "0326", nome: "LIVIA SOPHIA DOS SANTOS CORREA", turma: "1º Ano C" },

    { numero: "0330", nome: "MANUELLA COSTA REGO", turma: "1º Ano C" },
    { numero: "0329", nome: "MANUELLA COSTA REGO", turma: "1º Ano C" },

    { numero: "0332", nome: "NIVEA ETIELLI RODRIGUES DOS SANTOS", turma: "1º Ano C" },
    { numero: "0331", nome: "NIVEA ETIELLI RODRIGUES DOS SANTOS", turma: "1º Ano C" },

    { numero: "0334", nome: "PHILIPE ALVARO DA SILVA FERREIRA", turma: "1º Ano C" },
    { numero: "0333", nome: "PHILIPE ALVARO DA SILVA FERREIRA", turma: "1º Ano C" },

    { numero: "0336", nome: "PYETRA ELLOA FERREIRA QUARESMA", turma: "1º Ano C" },
    { numero: "0335", nome: "PYETRA ELLOA FERREIRA QUARESMA", turma: "1º Ano C" },

    { numero: "0338", nome: "RAYLLA LOBATO CARVALHO", turma: "1º Ano C" },
    { numero: "0337", nome: "RAYLLA LOBATO CARVALHO", turma: "1º Ano C" },

    { numero: "0340", nome: "TAYNAH VITORIA CASTRO PUREZA", turma: "1º Ano C" },
    { numero: "0339", nome: "TAYNAH VITORIA CASTRO PUREZA", turma: "1º Ano C" },

    { numero: "0342", nome: "YURI KAUAN PEREIRA TAVARES", turma: "1º Ano C" },
    { numero: "0341", nome: "YURI KAUAN PEREIRA TAVARES", turma: "1º Ano C" },

    { numero: "0344", nome: "ZOE GABRIELLY MACHADO SILVA", turma: "1º Ano C" },
    { numero: "0343", nome: "ZOE GABRIELLY MACHADO SILVA", turma: "1º Ano C" },

        { numero: "0760", nome: "ALICIA OLIVEIRA LOBATO", turma: "2º Ano A" },
    { numero: "0761", nome: "ALICIA OLIVEIRA LOBATO", turma: "2º Ano A" },

    { numero: "0253", nome: "ANALÚ OLIVEIRA LOBATO", turma: "2º Ano A" },
    { numero: "0254", nome: "ANALÚ OLIVEIRA LOBATO", turma: "2º Ano A" },

    { numero: "0255", nome: "ANDERSON RAFAEL CORREA DIAS", turma: "2º Ano A" },
    { numero: "0256", nome: "ANDERSON RAFAEL CORREA DIAS", turma: "2º Ano A" },

    { numero: "0257", nome: "ANNA VICTÓRIA SILVA DOS SANTOS", turma: "2º Ano A" },
    { numero: "0258", nome: "ANNA VICTÓRIA SILVA DOS SANTOS", turma: "2º Ano A" },

    { numero: "0762", nome: "ANTHONY PIETRO DOS SANTOS DIAS", turma: "2º Ano A" },
    { numero: "0763", nome: "ANTHONY PIETRO DOS SANTOS DIAS", turma: "2º Ano A" },

    { numero: "0770", nome: "ARTHUR DA SILVA RODRIGUES", turma: "2º Ano A" },
    { numero: "0771", nome: "ARTHUR DA SILVA RODRIGUES", turma: "2º Ano A" },

    { numero: "0764", nome: "ARTHUR LEITE DA SILVA", turma: "2º Ano A" },
    { numero: "0765", nome: "ARTHUR LEITE DA SILVA", turma: "2º Ano A" },

    { numero: "0766", nome: "BRAYAN MITCHELL PEREIRA AZEVEDO", turma: "2º Ano A" },
    { numero: "0767", nome: "BRAYAN MITCHELL PEREIRA AZEVEDO", turma: "2º Ano A" },

    { numero: "0160", nome: "CLARA KEMIL SANTOS RODRIGUES", turma: "2º Ano A" },
    { numero: "0161", nome: "CLARA KEMIL SANTOS RODRIGUES", turma: "2º Ano A" },

    { numero: "0158", nome: "DANIELLE GOMES CARNEIRO", turma: "2º Ano A" },
    { numero: "0159", nome: "DANIELLE GOMES CARNEIRO", turma: "2º Ano A" },

    { numero: "0409", nome: "ENZO PIETRO LOBATO RODRIGUES", turma: "2º Ano A" },
    { numero: "0155", nome: "ENZO PIETRO LOBATO RODRIGUES", turma: "2º Ano A" },

    { numero: "0156", nome: "GIOVANA LOBATO RODRIGUES", turma: "2º Ano A" },
    { numero: "0157", nome: "GIOVANA LOBATO RODRIGUES", turma: "2º Ano A" },

    { numero: "0162", nome: "GUILHERME RODRIGUES FARIAS", turma: "2º Ano A" },
    { numero: "0163", nome: "GUILHERME RODRIGUES FARIAS", turma: "2º Ano A" },

    { numero: "0164", nome: "HELOA AFONSO GOMES", turma: "2º Ano A" },
    { numero: "0165", nome: "HELOA AFONSO GOMES", turma: "2º Ano A" },

    { numero: "0801", nome: "ISAAC BITENCOURT LIMA", turma: "2º Ano A" },
    { numero: "0802", nome: "ISAAC BITENCOURT LIMA", turma: "2º Ano A" },

    { numero: "0168", nome: "ISABELA PEREIRA DOS SANTOS", turma: "2º Ano A" },
    { numero: "0169", nome: "ISABELA PEREIRA DOS SANTOS", turma: "2º Ano A" },

    { numero: "0166", nome: "KIMBERLY DIAS DO NASCIMENTO", turma: "2º Ano A" },
    { numero: "0167", nome: "KIMBERLY DIAS DO NASCIMENTO", turma: "2º Ano A" },

    { numero: "0888", nome: "LARA KARINY GOMES PANTOJA", turma: "2º Ano A" },
    { numero: "0777", nome: "LARA KARINY GOMES PANTOJA", turma: "2º Ano A" },

    { numero: "0776", nome: "MARIA CLARA SAGICA DE SOUSA", turma: "2º Ano A" },
    { numero: "0777", nome: "MARIA CLARA SAGICA DE SOUSA", turma: "2º Ano A" },

    { numero: "0778", nome: "RENAN GABRIEL DOS SANTOS CORREA", turma: "2º Ano A" },
    { numero: "0779", nome: "RENAN GABRIEL DOS SANTOS CORREA", turma: "2º Ano A" },

    { numero: "0780", nome: "SAYMON MIGUEL PEREIRA PINHEIRO", turma: "2º Ano A" },
    { numero: "0781", nome: "SAYMON MIGUEL PEREIRA PINHEIRO", turma: "2º Ano A" },

    { numero: "0782", nome: "THAYAN RODRIGO DA SILVA SOARES", turma: "2º Ano A" },
    { numero: "0784", nome: "THAYAN RODRIGO DA SILVA SOARES", turma: "2º Ano A" },

    { numero: "0783", nome: "VICTOR EMANUEL DE CARVALHO MIRANDA", turma: "2º Ano A" },
    { numero: "0785", nome: "VICTOR EMANUEL DE CARVALHO MIRANDA", turma: "2º Ano A" },

    { numero: "0769", nome: "VITOR LUIZ ESTUMANO PEREIRA", turma: "2º Ano A" },
    { numero: "0769", nome: "VITOR LUIZ ESTUMANO PEREIRA", turma: "2º Ano A" },

    { numero: "0803", nome: "JOSÉ DOMINIC NOVAES DA SILVA", turma: "2º Ano A" },
    { numero: "0804", nome: "JOSÉ DOMINIC NOVAES DA SILVA", turma: "2º Ano A" },

    { numero: "0582", nome: "ANA KLARA BAIA VIEIRA", turma: "2º Ano B" },
    { numero: "0581", nome: "ANA KLARA BAIA VIEIRA", turma: "2º Ano B" },

    { numero: "0829", nome: "ANA LIS DIAS FERREIRA", turma: "2º Ano B" },
    { numero: "0828", nome: "ANA LIS DIAS FERREIRA", turma: "2º Ano B" },

    { numero: "0831", nome: "AYLA MARIA FERREIRA FERREIRA", turma: "2º Ano B" },
    { numero: "0830", nome: "AYLA MARIA FERREIRA FERREIRA", turma: "2º Ano B" },

    { numero: "0224", nome: "BRYAN VICTOR DIAS VILHENA", turma: "2º Ano B" },
    { numero: "0223", nome: "BRYAN VICTOR DIAS VILHENA", turma: "2º Ano B" },

    { numero: "0226", nome: "CAETANO BELO LACERDA", turma: "2º Ano B" },
    { numero: "0225", nome: "CAETANO BELO LACERDA", turma: "2º Ano B" },

    { numero: "0228", nome: "CARLOS ADRIANO CARDOSO SANTOS", turma: "2º Ano B" },
    { numero: "0227", nome: "CARLOS ADRIANO CARDOSO SANTOS", turma: "2º Ano B" },

    { numero: "0230", nome: "CLEVER PIETRO CARDOSO RODRIGUES", turma: "2º Ano B" },
    { numero: "0229", nome: "CLEVER PIETRO CARDOSO RODRIGUES", turma: "2º Ano B" },

    { numero: "0855", nome: "DAVI FERREIRA BABARUA", turma: "2º Ano B" },
    { numero: "0854", nome: "DAVI FERREIRA BABARUA", turma: "2º Ano B" },

    { numero: "0856", nome: "DENNISE GONÇALVES PINHEIRO", turma: "2º Ano B" },
    { numero: "0857", nome: "DENNISE GONÇALVES PINHEIRO", turma: "2º Ano B" },

    { numero: "0858", nome: "ELYANE KARYNE SILVA FERREIRA", turma: "2º Ano B" },
    { numero: "0859", nome: "ELYANE KARYNE SILVA FERREIRA", turma: "2º Ano B" },

    { numero: "0231", nome: "EMANUELLA TEIXEIRA BENJÓ MOURA", turma: "2º Ano B" },
    { numero: "0232", nome: "EMANUELLA TEIXEIRA BENJÓ MOURA", turma: "2º Ano B" },

    { numero: "0233", nome: "EMILLY DANIELLE ABREU DA CRUZ", turma: "2º Ano B" },
    { numero: "0234", nome: "EMILLY DANIELLE ABREU DA CRUZ", turma: "2º Ano B" },

    { numero: "0235", nome: "ENZO GABRIEL LOPES DE ALCANTARA", turma: "2º Ano B" },
    { numero: "0236", nome: "ENZO GABRIEL LOPES DE ALCANTARA", turma: "2º Ano B" },

    { numero: "0237", nome: "ENZO MORAES PANTOJA", turma: "2º Ano B" },
    { numero: "0246", nome: "ENZO MORAES PANTOJA", turma: "2º Ano B" },

    { numero: "0238", nome: "FELIPE DA FONSECA BRITO", turma: "2º Ano B" },
    { numero: "0239", nome: "FELIPE DA FONSECA BRITO", turma: "2º Ano B" },

    { numero: "0240", nome: "GUILHERME PANTOJA DA SILVA", turma: "2º Ano B" },
    { numero: "0241", nome: "GUILHERME PANTOJA DA SILVA", turma: "2º Ano B" },

    { numero: "0242", nome: "HELENA VITÓRIA DA SILVA CARDOSO", turma: "2º Ano B" },
    { numero: "0243", nome: "HELENA VITÓRIA DA SILVA CARDOSO", turma: "2º Ano B" },

    { numero: "0244", nome: "ISAAC HIROYUKI ENOMOTO PINTO IWABUCHI", turma: "2º Ano B" },
    { numero: "0245", nome: "ISAAC HIROYUKI ENOMOTO PINTO IWABUCHI", turma: "2º Ano B" },

    { numero: "0247", nome: "JOAO LUCAS RODRIGUES DE ALCANTARA", turma: "2º Ano B" },
    { numero: "0248", nome: "JOAO LUCAS RODRIGUES DE ALCANTARA", turma: "2º Ano B" },

    { numero: "0249", nome: "KARLOS MELO DINIZ", turma: "2º Ano B" },
    { numero: "0250", nome: "KARLOS MELO DINIZ", turma: "2º Ano B" },

    { numero: "0251", nome: "MANUELA ALICYA LEITE DE ARAUJO", turma: "2º Ano B" },
    { numero: "0252", nome: "MANUELA ALICYA LEITE DE ARAUJO", turma: "2º Ano B" },

    { numero: "0860", nome: "MAYSA GAMA BAIA", turma: "2º Ano B" },
    { numero: "0861", nome: "MAYSA GAMA BAIA", turma: "2º Ano B" },

    { numero: "0772", nome: "NICOLAS JHONNY BAIA VAZ", turma: "2º Ano B" },
    { numero: "0773", nome: "NICOLAS JHONNY BAIA VAZ", turma: "2º Ano B" },

    { numero: "0758", nome: "RAFAELLY DOS SANTOS ANDRE", turma: "2º Ano B" },
    { numero: "0759", nome: "RAFAELLY DOS SANTOS ANDRE", turma: "2º Ano B" },

     { numero: "0282", nome: "ADAM DE ALCANTARA RODRIGUES", turma: "2º Ano C" },
    { numero: "0281", nome: "ADAM DE ALCANTARA RODRIGUES", turma: "2º Ano C" },

    { numero: "0284", nome: "ALEXANDRE FILIPE BARRETO PINHEIRO", turma: "2º Ano C" },
    { numero: "0283", nome: "ALEXANDRE FILIPE BARRETO PINHEIRO", turma: "2º Ano C" },

    { numero: "0285", nome: "ANA BEATRIZ SANTOS COSTA", turma: "2º Ano C" },
    { numero: "0259", nome: "ANA BEATRIZ SANTOS COSTA", turma: "2º Ano C" },

    { numero: "0287", nome: "ANA CLARA CUNHA DOS SANTOS", turma: "2º Ano C" },
    { numero: "0286", nome: "ANA CLARA CUNHA DOS SANTOS", turma: "2º Ano C" },

    { numero: "0289", nome: "ANA RAFAELA LOBATO VILHENA", turma: "2º Ano C" },
    { numero: "0288", nome: "ANA RAFAELA LOBATO VILHENA", turma: "2º Ano C" },

    { numero: "0291", nome: "ANA SOPHIA FRAZÃO MARQUES DOS SANTOS", turma: "2º Ano C" },
    { numero: "0290", nome: "ANA SOPHIA FRAZÃO MARQUES DOS SANTOS", turma: "2º Ano C" },

    { numero: "0293", nome: "ARIELEM DA SILVA DIAS", turma: "2º Ano C" },
    { numero: "0292", nome: "ARIELEM DA SILVA DIAS", turma: "2º Ano C" },

    { numero: "0295", nome: "ARTHUR FERREIRA CARDOSO", turma: "2º Ano C" },
    { numero: "0294", nome: "ARTHUR FERREIRA CARDOSO", turma: "2º Ano C" },

    { numero: "0434", nome: "ARTHUR NILTON VILHENA PANTOJA", turma: "2º Ano C" },
    { numero: "0433", nome: "ARTHUR NILTON VILHENA PANTOJA", turma: "2º Ano C" },

    { numero: "0436", nome: "AYLLA ANDRESSA LIMA DE SOUSA", turma: "2º Ano C" },
    { numero: "0435", nome: "AYLLA ANDRESSA LIMA DE SOUSA", turma: "2º Ano C" },

    { numero: "0438", nome: "DERYCK LORRAN SOUZA DOS SANTOS", turma: "2º Ano C" },
    { numero: "0437", nome: "DERYCK LORRAN SOUZA DOS SANTOS", turma: "2º Ano C" },

    { numero: "0440", nome: "ELENA DA SILVA RODRIGUES", turma: "2º Ano C" },
    { numero: "0439", nome: "ELENA DA SILVA RODRIGUES", turma: "2º Ano C" },

    { numero: "0442", nome: "HÉLDER DE SOUZA CARNEIRO", turma: "2º Ano C" },
    { numero: "0441", nome: "HÉLDER DE SOUZA CARNEIRO", turma: "2º Ano C" },

    { numero: "0444", nome: "JOÃO HEYTOR DO CARMO MASCARENHAS", turma: "2º Ano C" },
    { numero: "0443", nome: "JOÃO HEYTOR DO CARMO MASCARENHAS", turma: "2º Ano C" },

    { numero: "0446", nome: "JOAQUIM HENRIQUE DIAS PINTO", turma: "2º Ano C" },
    { numero: "0445", nome: "JOAQUIM HENRIQUE DIAS PINTO", turma: "2º Ano C" },

    { numero: "0448", nome: "JOSE ARTHUR FERREIRA PANTOJA", turma: "2º Ano C" },
    { numero: "0447", nome: "JOSE ARTHUR FERREIRA PANTOJA", turma: "2º Ano C" },

    { numero: "0450", nome: "LARA MICAELLY SANTOS REIS", turma: "2º Ano C" },
    { numero: "0449", nome: "LARA MICAELLY SANTOS REIS", turma: "2º Ano C" },

    { numero: "0452", nome: "LAURA MANUELA ARAUJO PINHEIRO", turma: "2º Ano C" },
    { numero: "0451", nome: "LAURA MANUELA ARAUJO PINHEIRO", turma: "2º Ano C" },

    { numero: "0454", nome: "LYANDRA KAROLINNE RODRIGUES DOS SANTOS", turma: "2º Ano C" },
    { numero: "0453", nome: "LYANDRA KAROLINNE RODRIGUES DOS SANTOS", turma: "2º Ano C" },

    { numero: "0456", nome: "MARIA LUISA CORREIA LOBO", turma: "2º Ano C" },
    { numero: "0455", nome: "MARIA LUISA CORREIA LOBO", turma: "2º Ano C" },

    { numero: "0458", nome: "MARIA VITORIA RIBEIRO COSTA", turma: "2º Ano C" },
    { numero: "0457", nome: "MARIA VITORIA RIBEIRO COSTA", turma: "2º Ano C" },

    { numero: "0460", nome: "MAYLANE KETTELEN BARBOSA E SILVA", turma: "2º Ano C" },
    { numero: "0459", nome: "MAYLANE KETTELEN BARBOSA E SILVA", turma: "2º Ano C" },

    { numero: "0428", nome: "PEDRO HENRIQUE QUARESMA FERREIRA", turma: "2º Ano C" },
    { numero: "0427", nome: "PEDRO HENRIQUE QUARESMA FERREIRA", turma: "2º Ano C" },

    { numero: "0432", nome: "RAFAELA ANDRÉ FRANCO", turma: "2º Ano C" },
    { numero: "0431", nome: "RAFAELA ANDRÉ FRANCO", turma: "2º Ano C" },

    { numero: "0430", nome: "RUBIA DA SILVA LOBATO COSTA", turma: "2º Ano C" },
    { numero: "0429", nome: "RUBIA DA SILVA LOBATO COSTA", turma: "2º Ano C" },

    { numero: "0420", nome: "VITÓRIA CORRÊA FERREIRA", turma: "2º Ano C" },
    { numero: "0328", nome: "VITÓRIA CORRÊA FERREIRA", turma: "2º Ano C" },

        { numero: "0866", nome: "AGNES LIMA MATTOS", turma: "2º Ano D" },
    { numero: "0865", nome: "AGNES LIMA MATTOS", turma: "2º Ano D" },

    { numero: "0864", nome: "CARMEM CRISTINA DA COSTA SERRÃO", turma: "2º Ano D" },
    { numero: "0863", nome: "CARMEM CRISTINA DA COSTA SERRÃO", turma: "2º Ano D" },

    { numero: "0487", nome: "DHAYELLE DE CÁSSIA DOS SANTOS FERREIRA", turma: "2º Ano D" },
    { numero: "0862", nome: "DHAYELLE DE CÁSSIA DOS SANTOS FERREIRA", turma: "2º Ano D" },

    { numero: "0280", nome: "ELOA SANTOS CORREA", turma: "2º Ano D" },
    { numero: "0279", nome: "ELOA SANTOS CORREA", turma: "2º Ano D" },

    { numero: "0462", nome: "ELOISE SANTOS CORREA", turma: "2º Ano D" },
    { numero: "0461", nome: "ELOISE SANTOS CORREA", turma: "2º Ano D" },

    { numero: "0464", nome: "EMANUELLY FERREIRA CARVALHO", turma: "2º Ano D" },
    { numero: "0463", nome: "EMANUELLY FERREIRA CARVALHO", turma: "2º Ano D" },

    { numero: "0466", nome: "ERICK CAMILO MAUES DA COSTA", turma: "2º Ano D" },
    { numero: "0465", nome: "ERICK CAMILO MAUES DA COSTA", turma: "2º Ano D" },

    { numero: "0468", nome: "GIOVANNA COSTA DIAS", turma: "2º Ano D" },
    { numero: "0467", nome: "GIOVANNA COSTA DIAS", turma: "2º Ano D" },

    { numero: "0470", nome: "ISIS PEREIRA CARDOSO", turma: "2º Ano D" },
    { numero: "0469", nome: "ISIS PEREIRA CARDOSO", turma: "2º Ano D" },

    { numero: "0472", nome: "JHULIANA BRABO BAIA", turma: "2º Ano D" },
    { numero: "0471", nome: "JHULIANA BRABO BAIA", turma: "2º Ano D" },

    { numero: "0260", nome: "JOÃO DAVI PONTES BATISTA QUARESMA", turma: "2º Ano D" },
    { numero: "0312", nome: "JOÃO DAVI PONTES BATISTA QUARESMA", turma: "2º Ano D" },

    { numero: "0262", nome: "LARA IONÁ PINHEIRO DE BRITO", turma: "2º Ano D" },
    { numero: "0261", nome: "LARA IONÁ PINHEIRO DE BRITO", turma: "2º Ano D" },

    { numero: "0264", nome: "LAURA CRUZ DA SILVA", turma: "2º Ano D" },
    { numero: "0263", nome: "LAURA CRUZ DA SILVA", turma: "2º Ano D" },

    { numero: "0266", nome: "LORENZO PEREIRA SARAIVA", turma: "2º Ano D" },
    { numero: "0265", nome: "LORENZO PEREIRA SARAIVA", turma: "2º Ano D" },

    { numero: "0268", nome: "MARCOS VINICIUS DA COSTA BAIA", turma: "2º Ano D" },
    { numero: "0267", nome: "MARCOS VINICIUS DA COSTA BAIA", turma: "2º Ano D" },

    { numero: "0270", nome: "MARIA CECILIA FONSECA MORAES", turma: "2º Ano D" },
    { numero: "0269", nome: "MARIA CECILIA FONSECA MORAES", turma: "2º Ano D" },

    { numero: "0274", nome: "MATHEUS FERREIRA DE ABREU", turma: "2º Ano D" },
    { numero: "0273", nome: "MATHEUS FERREIRA DE ABREU", turma: "2º Ano D" },

    { numero: "0276", nome: "MELINA VITÓRIA BENTES DE SARGES", turma: "2º Ano D" },
    { numero: "0275", nome: "MELINA VITÓRIA BENTES DE SARGES", turma: "2º Ano D" },

    { numero: "0278", nome: "PÂMELA DE JESUS FERREIRA DA SILVA", turma: "2º Ano D" },
    { numero: "0277", nome: "PÂMELA DE JESUS FERREIRA DA SILVA", turma: "2º Ano D" },

    { numero: "0297", nome: "PÉROLA EMANUELY RODRIGUES MARQUES", turma: "2º Ano D" },
    { numero: "0296", nome: "PÉROLA EMANUELY RODRIGUES MARQUES", turma: "2º Ano D" },

    { numero: "0299", nome: "RYAN RODRIGO GEMAQUE DE SOUZA", turma: "2º Ano D" },
    { numero: "0298", nome: "RYAN RODRIGO GEMAQUE DE SOUZA", turma: "2º Ano D" },

    { numero: "0301", nome: "STEPHANNY JAMILLLY VIEGAS PEREIRA", turma: "2º Ano D" },
    { numero: "0300", nome: "STEPHANNY JAMILLLY VIEGAS PEREIRA", turma: "2º Ano D" },

    { numero: "0303", nome: "THAYLIA VICTÓRIA SILVA AMARAL", turma: "2º Ano D" },
    { numero: "0302", nome: "THAYLIA VICTÓRIA SILVA AMARAL", turma: "2º Ano D" },

    { numero: "0305", nome: "THEYLLON GABRIEL PEREIRA CARDOSO", turma: "2º Ano D" },
    { numero: "0304", nome: "THEYLLON GABRIEL PEREIRA CARDOSO", turma: "2º Ano D" },

    { numero: "0307", nome: "MARIA EDUARDA", turma: "2º Ano D" },
    { numero: "0306", nome: "MARIA EDUARDA", turma: "2º Ano D" },

        { numero: "0101", nome: "AMANDA LAIS MAGNO RODRIGUES", turma: "3º Ano A" },
    { numero: "0102", nome: "AMANDA LAIS MAGNO RODRIGUES", turma: "3º Ano A" },

    { numero: "0365", nome: "ANDREY SILVA DA SILVA", turma: "3º Ano A" },
    { numero: "0366", nome: "ANDREY SILVA DA SILVA", turma: "3º Ano A" },

    { numero: "0367", nome: "ARYSON SANTOS DE ALMEIDA", turma: "3º Ano A" },
    { numero: "0368", nome: "ARYSON SANTOS DE ALMEIDA", turma: "3º Ano A" },

    { numero: "0369", nome: "BIANCA MATOS CARDOSO", turma: "3º Ano A" },
    { numero: "0370", nome: "BIANCA MATOS CARDOSO", turma: "3º Ano A" },

    { numero: "0371", nome: "BRUNA FERREIRA RODRIGUES", turma: "3º Ano A" },
    { numero: "0372", nome: "BRUNA FERREIRA RODRIGUES", turma: "3º Ano A" },

    { numero: "0373", nome: "ELLYZA MANUELLY PACHECO DOS SANTOS", turma: "3º Ano A" },
    { numero: "0374", nome: "ELLYZA MANUELLY PACHECO DOS SANTOS", turma: "3º Ano A" },

    { numero: "0375", nome: "FELIPE FARIAS MARQUES", turma: "3º Ano A" },
    { numero: "0376", nome: "FELIPE FARIAS MARQUES", turma: "3º Ano A" },

    { numero: "0377", nome: "GABRIEL GOMES PEREIRA", turma: "3º Ano A" },
    { numero: "0378", nome: "GABRIEL GOMES PEREIRA", turma: "3º Ano A" },

    { numero: "0379", nome: "GABRIEL JESUS GOMES DOS PASSOS", turma: "3º Ano A" },
    { numero: "0380", nome: "GABRIEL JESUS GOMES DOS PASSOS", turma: "3º Ano A" },

    { numero: "0381", nome: "HADASSA ANDRÉ NEGRÃO", turma: "3º Ano A" },
    { numero: "0382", nome: "HADASSA ANDRÉ NEGRÃO", turma: "3º Ano A" },

    { numero: "0383", nome: "HELOA RIBEIRO DA SILVA", turma: "3º Ano A" },
    { numero: "0384", nome: "HELOA RIBEIRO DA SILVA", turma: "3º Ano A" },

    { numero: "0385", nome: "HELOISE SILVA RODRIGUES", turma: "3º Ano A" },
    { numero: "0386", nome: "HELOISE SILVA RODRIGUES", turma: "3º Ano A" },

    { numero: "0387", nome: "JAMES TAYLOR RODRIGUES DA SILVA", turma: "3º Ano A" },
    { numero: "0388", nome: "JAMES TAYLOR RODRIGUES DA SILVA", turma: "3º Ano A" },

    { numero: "0389", nome: "JOÃO CARLOS MENDONÇA COBEL", turma: "3º Ano A" },
    { numero: "0390", nome: "JOÃO CARLOS MENDONÇA COBEL", turma: "3º Ano A" },

    { numero: "0391", nome: "KAIO MANOEL DA SILVA PINTO CRUZ", turma: "3º Ano A" },
    { numero: "0392", nome: "KAIO MANOEL DA SILVA PINTO CRUZ", turma: "3º Ano A" },

    { numero: "0393", nome: "LIVIA VICTORIA PARANHOS DA SILVA", turma: "3º Ano A" },
    { numero: "0394", nome: "LIVIA VICTORIA PARANHOS DA SILVA", turma: "3º Ano A" },

    { numero: "0395", nome: "LUAN COSTA SILVA", turma: "3º Ano A" },
    { numero: "0396", nome: "LUAN COSTA SILVA", turma: "3º Ano A" },

    { numero: "0397", nome: "LUCIANO SANTOS DE VILHENA", turma: "3º Ano A" },
    { numero: "0398", nome: "LUCIANO SANTOS DE VILHENA", turma: "3º Ano A" },

    { numero: "0399", nome: "MAIZA FERREIRA NOGUEIRA", turma: "3º Ano A" },
    { numero: "0400", nome: "MAIZA FERREIRA NOGUEIRA", turma: "3º Ano A" },

    { numero: "0401", nome: "MANUELA SANTOS DE CARVALHO", turma: "3º Ano A" },
    { numero: "0402", nome: "MANUELA SANTOS DE CARVALHO", turma: "3º Ano A" },

    { numero: "0403", nome: "MARIA CLARA BELO LACERDA", turma: "3º Ano A" },
    { numero: "0404", nome: "MARIA CLARA BELO LACERDA", turma: "3º Ano A" },

    { numero: "0405", nome: "MARIA CLARA CARVALHO SANTOS", turma: "3º Ano A" },
    { numero: "0406", nome: "MARIA CLARA CARVALHO SANTOS", turma: "3º Ano A" },

    { numero: "0407", nome: "MONALISA SANTOS QUARESMA", turma: "3º Ano A" },
    { numero: "0408", nome: "MONALISA SANTOS QUARESMA", turma: "3º Ano A" },

    { numero: "0410", nome: "REBECCA FERREIRA ESTUMANO", turma: "3º Ano A" },
    { numero: "0411", nome: "REBECCA FERREIRA ESTUMANO", turma: "3º Ano A" },

    { numero: "0412", nome: "RILLARY CARDOSO DE SOUSA", turma: "3º Ano A" },
    { numero: "0413", nome: "RILLARY CARDOSO DE SOUSA", turma: "3º Ano A" },

    { numero: "0414", nome: "THAYLLA CAMILY DA SILVA PINHEIRO", turma: "3º Ano A" },
    { numero: "0415", nome: "THAYLLA CAMILY DA SILVA PINHEIRO", turma: "3º Ano A" },

    { numero: "0416", nome: "YAGO SOUSA DOS SANTOS", turma: "3º Ano A" },
    { numero: "0417", nome: "YAGO SOUSA DOS SANTOS", turma: "3º Ano A" },

     { numero: "0725", nome: "ANTONILSON DOS SANTOS VIEGAS JÚNIOR", turma: "3º Ano B" },
    { numero: "0724", nome: "ANTONILSON DOS SANTOS VIEGAS JÚNIOR", turma: "3º Ano B" },

    { numero: "0729", nome: "ASAFE RODRIGUES E RODRIGUES", turma: "3º Ano B" },
    { numero: "0728", nome: "ASAFE RODRIGUES E RODRIGUES", turma: "3º Ano B" },

    { numero: "0723", nome: "DANIELLY VILHENA RODRIGUES", turma: "3º Ano B" },
    { numero: "0722", nome: "DANIELLY VILHENA RODRIGUES", turma: "3º Ano B" },

    { numero: "0727", nome: "DERICK ANTONY VILHENA DE ALMEIDA", turma: "3º Ano B" },
    { numero: "0726", nome: "DERICK ANTONY VILHENA DE ALMEIDA", turma: "3º Ano B" },

    { numero: "0696", nome: "ELIZABETH FERREIRA OLIVEIRA", turma: "3º Ano B" },
    { numero: "0695", nome: "ELIZABETH FERREIRA OLIVEIRA", turma: "3º Ano B" },

    { numero: "0698", nome: "EMILIA BARREIROS DE SOUSA", turma: "3º Ano B" },
    { numero: "0697", nome: "EMILIA BARREIROS DE SOUSA", turma: "3º Ano B" },

    { numero: "0700", nome: "FÁBIO JUNHO BRAGA SARGES", turma: "3º Ano B" },
    { numero: "0699", nome: "FÁBIO JUNHO BRAGA SARGES", turma: "3º Ano B" },

    { numero: "0702", nome: "HADASSA LORRANY COSTA RODRIGUES", turma: "3º Ano B" },
    { numero: "0701", nome: "HADASSA LORRANY COSTA RODRIGUES", turma: "3º Ano B" },

    { numero: "0704", nome: "HEVELLYN AGATHA MACIEL DOS SANTOS", turma: "3º Ano B" },
    { numero: "0703", nome: "HEVELLYN AGATHA MACIEL DOS SANTOS", turma: "3º Ano B" },

    { numero: "0272", nome: "IZABELLE SOARES DOS SANTOS", turma: "3º Ano B" },
    { numero: "0271", nome: "IZABELLE SOARES DOS SANTOS", turma: "3º Ano B" },

    { numero: "0868", nome: "JOÃO VICTOR DA CONCEIÇÃO SARGES", turma: "3º Ano B" },
    { numero: "0867", nome: "JOÃO VICTOR DA CONCEIÇÃO SARGES", turma: "3º Ano B" },

    { numero: "0870", nome: "JUAN PATRYCK PEREIRA DA SILVA", turma: "3º Ano B" },
    { numero: "0869", nome: "JUAN PATRYCK PEREIRA DA SILVA", turma: "3º Ano B" },

    { numero: "0872", nome: "KEMILLY CAMILA CARDOSO DOS SANTOS", turma: "3º Ano B" },
    { numero: "0871", nome: "KEMILLY CAMILA CARDOSO DOS SANTOS", turma: "3º Ano B" },

    { numero: "0874", nome: "LAIS LIMA DE SOUZA", turma: "3º Ano B" },
    { numero: "0873", nome: "LAIS LIMA DE SOUZA", turma: "3º Ano B" },

    { numero: "0876", nome: "LUIS MIGUEL SOUZA FARIAS", turma: "3º Ano B" },
    { numero: "0875", nome: "LUIS MIGUEL SOUZA FARIAS", turma: "3º Ano B" },

    { numero: "0878", nome: "MARIA CLARA CARVALHO QUARESMA", turma: "3º Ano B" },
    { numero: "0877", nome: "MARIA CLARA CARVALHO QUARESMA", turma: "3º Ano B" },

    { numero: "0880", nome: "MARIA ISABELA BRANDÃO DA SILVA", turma: "3º Ano B" },
    { numero: "0879", nome: "MARIA ISABELA BRANDÃO DA SILVA", turma: "3º Ano B" },

    { numero: "0882", nome: "MIGUEL FILIPE ALMEIDA ROCHA", turma: "3º Ano B" },
    { numero: "0881", nome: "MIGUEL FILIPE ALMEIDA ROCHA", turma: "3º Ano B" },

    { numero: "0884", nome: "MURILO RIBEIRO RODRIGUES", turma: "3º Ano B" },
    { numero: "0883", nome: "MURILO RIBEIRO RODRIGUES", turma: "3º Ano B" },

    { numero: "0888", nome: "NICOLLE SILVA DA SILVA", turma: "3º Ano B" },
    { numero: "0887", nome: "NICOLLE SILVA DA SILVA", turma: "3º Ano B" },

    { numero: "0890", nome: "RYAN TAVARES ALVES", turma: "3º Ano B" },
    { numero: "0889", nome: "RYAN TAVARES ALVES", turma: "3º Ano B" },

    { numero: "0891", nome: "SAMUEL NATHAN GOMES DE AZEVEDO", turma: "3º Ano B" },
    { numero: "0892", nome: "SAMUEL NATHAN GOMES DE AZEVEDO", turma: "3º Ano B" },

    { numero: "0894", nome: "SAULO ANTONIO BITENCOURT DOS SANTOS", turma: "3º Ano B" },
    { numero: "0893", nome: "SAULO ANTONIO BITENCOURT DOS SANTOS", turma: "3º Ano B" },

    { numero: "0896", nome: "TALITA FEBE DIAS DA SILVA", turma: "3º Ano B" },
    { numero: "0895", nome: "TALITA FEBE DIAS DA SILVA", turma: "3º Ano B" },

    { numero: "0886", nome: "YSABELLA LOBATO MAUES", turma: "3º Ano B" },
    { numero: "0885", nome: "YSABELLA LOBATO MAUES", turma: "3º Ano B" },

        { numero: "0735", nome: "ADRIEL LIMA BARRETO", turma: "3º Ano C" },
    { numero: "0734", nome: "ADRIEL LIMA BARRETO", turma: "3º Ano C" },

    { numero: "0737", nome: "ANA CAMILLA SANTOS DE LIMA", turma: "3º Ano C" },
    { numero: "0736", nome: "ANA CAMILLA SANTOS DE LIMA", turma: "3º Ano C" },

    { numero: "0739", nome: "ARTHUR RIBEIRO DE SOUSA", turma: "3º Ano C" },
    { numero: "0738", nome: "ARTHUR RIBEIRO DE SOUSA", turma: "3º Ano C" },

    { numero: "0741", nome: "BENJAMIN ARTHUR SILVA DA SILVA", turma: "3º Ano C" },
    { numero: "0740", nome: "BENJAMIN ARTHUR SILVA DA SILVA", turma: "3º Ano C" },

    { numero: "0743", nome: "CARLA MORAES MOREIRA", turma: "3º Ano C" },
    { numero: "0742", nome: "CARLA MORAES MOREIRA", turma: "3º Ano C" },

    { numero: "0745", nome: "DANILO VILHENA FERREIRA", turma: "3º Ano C" },
    { numero: "0744", nome: "DANILO VILHENA FERREIRA", turma: "3º Ano C" },

    { numero: "0747", nome: "DAVI RODRIGUES CARDOSO", turma: "3º Ano C" },
    { numero: "0746", nome: "DAVI RODRIGUES CARDOSO", turma: "3º Ano C" },

    { numero: "0749", nome: "DAVI SENA MARINHO", turma: "3º Ano C" },
    { numero: "0748", nome: "DAVI SENA MARINHO", turma: "3º Ano C" },

    { numero: "0751", nome: "DOUGLAS RAPHAEL DE OLIVEIRA CARDOSO", turma: "3º Ano C" },
    { numero: "0750", nome: "DOUGLAS RAPHAEL DE OLIVEIRA CARDOSO", turma: "3º Ano C" },

    { numero: "0898", nome: "ENZO GUSTAVO PINTO MENEZES", turma: "3º Ano C" },
    { numero: "0897", nome: "ENZO GUSTAVO PINTO MENEZES", turma: "3º Ano C" },

    { numero: "0900", nome: "EVANDRO DOS SANTOS REIS SILVA", turma: "3º Ano C" },
    { numero: "0899", nome: "EVANDRO DOS SANTOS REIS SILVA", turma: "3º Ano C" },

    { numero: "0902", nome: "HENRIQUE FARIAS BELO", turma: "3º Ano C" },
    { numero: "0901", nome: "HENRIQUE FARIAS BELO", turma: "3º Ano C" },

    { numero: "0904", nome: "KAIO GABRIEL GOMES RODRIGUES", turma: "3º Ano C" },
    { numero: "0903", nome: "KAIO GABRIEL GOMES RODRIGUES", turma: "3º Ano C" },

    { numero: "0906", nome: "LARA IZABELLY MORAES BITENCOURT", turma: "3º Ano C" },
    { numero: "0905", nome: "LARA IZABELLY MORAES BITENCOURT", turma: "3º Ano C" },

    { numero: "0908", nome: "LAURA JOSEFA DO COUTO RODRIGUES", turma: "3º Ano C" },
    { numero: "0907", nome: "LAURA JOSEFA DO COUTO RODRIGUES", turma: "3º Ano C" },

    { numero: "0910", nome: "LEONARDO JOAQUIM RIBEIRO COSTA", turma: "3º Ano C" },
    { numero: "0909", nome: "LEONARDO JOAQUIM RIBEIRO COSTA", turma: "3º Ano C" },

    { numero: "0912", nome: "LUCAS DAVI CORREA OLIVEIRA", turma: "3º Ano C" },
    { numero: "0911", nome: "LUCAS DAVI CORREA OLIVEIRA", turma: "3º Ano C" },

    { numero: "0914", nome: "MANUELLA OLIVEIRA DA CRUZ", turma: "3º Ano C" },
    { numero: "0913", nome: "MANUELLA OLIVEIRA DA CRUZ", turma: "3º Ano C" },

    { numero: "0916", nome: "MARIA ISIS DA CUNHA FONSECA", turma: "3º Ano C" },
    { numero: "0915", nome: "MARIA ISIS DA CUNHA FONSECA", turma: "3º Ano C" },

    { numero: "0796", nome: "MATHEUS KAIO ANDRÉ RODRIGUES DE ALMEIDA", turma: "3º Ano C" },
    { numero: "0705", nome: "MATHEUS KAIO ANDRÉ RODRIGUES DE ALMEIDA", turma: "3º Ano C" },

    { numero: "0708", nome: "MILLENA SARGES QUARESMA", turma: "3º Ano C" },
    { numero: "0707", nome: "MILLENA SARGES QUARESMA", turma: "3º Ano C" },

    { numero: "0710", nome: "PIETRO ALEXANDRE LIMA CARDOSO", turma: "3º Ano C" },
    { numero: "0709", nome: "PIETRO ALEXANDRE LIMA CARDOSO", turma: "3º Ano C" },

    { numero: "0712", nome: "RILLARY VITORIA SANTOS ALMEIDA", turma: "3º Ano C" },
    { numero: "0711", nome: "RILLARY VITORIA SANTOS ALMEIDA", turma: "3º Ano C" },

    { numero: "0715", nome: "SHAYLLA EMANOELY MORAES DRAGO", turma: "3º Ano C" },
    { numero: "0714", nome: "SHAYLLA EMANOELY MORAES DRAGO", turma: "3º Ano C" },

    { numero: "0717", nome: "THAYLLA DANIELLE BARROS RODRIGUES", turma: "3º Ano C" },
    { numero: "0716", nome: "THAYLLA DANIELLE BARROS RODRIGUES", turma: "3º Ano C" },

    { numero: "0719", nome: "VICTOR MANOEL FELIZ DA SILVA", turma: "3º Ano C" },
    { numero: "0718", nome: "VICTOR MANOEL FELIZ DA SILVA", turma: "3º Ano C" },

    { numero: "0721", nome: "YASMIN SOPHIA GONÇALVES FERREIRA", turma: "3º Ano C" },
    { numero: "0720", nome: "YASMIN SOPHIA GONÇALVES FERREIRA", turma: "3º Ano C" },

        { numero: "0823", nome: "ANNA LAURA DOS ANJOS OLIVEIRA LIMA", turma: "4º Ano A" },
    { numero: "0822", nome: "ANNA LAURA DOS ANJOS OLIVEIRA LIMA", turma: "4º Ano A" },

    { numero: "0546", nome: "ANTHONY MANOEL MACEDO DA SILVA", turma: "4º Ano A" },

    { numero: "0548", nome: "ARTHUR DIAS DOS SANTOS", turma: "4º Ano A" },

    { numero: "0825", nome: "ARTHUR SERRAO DOS SANTOS", turma: "4º Ano A" },
    { numero: "0824", nome: "ARTHUR SERRAO DOS SANTOS", turma: "4º Ano A" },

    { numero: "0580", nome: "CAMILLY KETHELLEN FERREIRA MELO", turma: "4º Ano A" },

    { numero: "0827", nome: "CAMILO LUIS VILHENA ALCANTARA", turma: "4º Ano A" },
    { numero: "0826", nome: "CAMILO LUIS VILHENA ALCANTARA", turma: "4º Ano A" },

    { numero: "0103", nome: "CIBELLY THAIS LIMA DE SOUSA", turma: "4º Ano A" },

    { numero: "0208", nome: "ELOAH VASCONCELOS LEITE", turma: "4º Ano A" },

    { numero: "0210", nome: "EMANUELLY DE KASSIA MACEDO DOS SANTOS", turma: "4º Ano A" },

    { numero: "0212", nome: "ESTER VASCONCELOS DE ANDRADE", turma: "4º Ano A" },

    { numero: "0214", nome: "FRANCINEI ARTHUR ARAÚJO SOARES", turma: "4º Ano A" },

    { numero: "0216", nome: "FRANCISCO WELTON CASTRO PUREZA", turma: "4º Ano A" },

    { numero: "0218", nome: "GIULIANA VILHENA LIMA", turma: "4º Ano A" },

    { numero: "0220", nome: "HELOISA QUARESMA CARNEIRO", turma: "4º Ano A" },

    { numero: "0222", nome: "JOÃO LUCAS SILVA CARDOSO PACIDÔNIO", turma: "4º Ano A" },

    { numero: "0833", nome: "JOAO PEDRO RODRIGUES MENDES", turma: "4º Ano A" },

    { numero: "0835", nome: "JOSUÉ DE ALCANTARA RIBEIRO", turma: "4º Ano A" },
    { numero: "0834", nome: "JOSUÉ DE ALCANTARA RIBEIRO", turma: "4º Ano A" },

    { numero: "0837", nome: "KAUE SAMUEL NAHUM CRUZ", turma: "4º Ano A" },

    { numero: "0839", nome: "LAURA EMANUELLE RODRIGUES GONÇALVES", turma: "4º Ano A" },

    { numero: "0841", nome: "LAYANNE COELHO DA CUNHA", turma: "4º Ano A" },

    { numero: "0843", nome: "RAYSSA CRISTINE DE SOUZA BRAGA", turma: "4º Ano A" },
    { numero: "0842", nome: "RAYSSA CRISTINE DE SOUZA BRAGA", turma: "4º Ano A" },

    { numero: "0845", nome: "REBECCA SOPHIA BITENCOURT MAUES", turma: "4º Ano A" },
    { numero: "0844", nome: "REBECCA SOPHIA BITENCOURT MAUES", turma: "4º Ano A" },

    { numero: "0847", nome: "RODRIGO ANDRE DA SILVA", turma: "4º Ano A" },
    { numero: "0846", nome: "RODRIGO ANDRE DA SILVA", turma: "4º Ano A" },

    { numero: "0853", nome: "RODRIGO DE JESUS CASTRO RODRIGUES", turma: "4º Ano A" },
    { numero: "0852", nome: "RODRIGO DE JESUS CASTRO RODRIGUES", turma: "4º Ano A" },

    { numero: "0849", nome: "RYAN RICARDO MONTEIRO MARTINS", turma: "4º Ano A" },

    { numero: "0851", nome: "SAULO RODRIGUES PERNA", turma: "4º Ano A" },

    { numero: "0855", nome: "WELLINGTON PEREIRA DOS SANTOS NETO", turma: "4º Ano A" },

        { numero: "0585", nome: "ALIANE FONSECA RODRIGUES", turma: "4º Ano B" },
    { numero: "0584", nome: "ALIANE FONSECA RODRIGUES", turma: "4º Ano B" },

    { numero: "0587", nome: "ALLANA VALENTINA LEÃO FERREIRA", turma: "4º Ano B" },
    { numero: "0586", nome: "ALLANA VALENTINA LEÃO FERREIRA", turma: "4º Ano B" },

    { numero: "0589", nome: "ANDRE PIETRO MARQUES BARRETO", turma: "4º Ano B" },
    { numero: "0588", nome: "ANDRE PIETRO MARQUES BARRETO", turma: "4º Ano B" },

    { numero: "0591", nome: "ANDREY FELIPE MORAES VILHENA", turma: "4º Ano B" },
    { numero: "0590", nome: "ANDREY FELIPE MORAES VILHENA", turma: "4º Ano B" },

    { numero: "0593", nome: "CAIO DANILO SANTOS ARAUJO", turma: "4º Ano B" },
    { numero: "0592", nome: "CAIO DANILO SANTOS ARAUJO", turma: "4º Ano B" },

    { numero: "0595", nome: "CARLOS DANIEL VIANA BELO", turma: "4º Ano B" },
    { numero: "0594", nome: "CARLOS DANIEL VIANA BELO", turma: "4º Ano B" },

    { numero: "0597", nome: "CARLOS FELIPE LOBATO PIRES ARAUJO", turma: "4º Ano B" },
    { numero: "0596", nome: "CARLOS FELIPE LOBATO PIRES ARAUJO", turma: "4º Ano B" },

    { numero: "0599", nome: "DAVI LUCCA VINAGRE FLORIZANO", turma: "4º Ano B" },
    { numero: "0598", nome: "DAVI LUCCA VINAGRE FLORIZANO", turma: "4º Ano B" },

    { numero: "0601", nome: "DAVI REGO RODRIGUES", turma: "4º Ano B" },
    { numero: "0600", nome: "DAVI REGO RODRIGUES", turma: "4º Ano B" },

    { numero: "0603", nome: "DAVI VITOR DOS SANTOS PINHEIRO", turma: "4º Ano B" },
    { numero: "0602", nome: "DAVI VITOR DOS SANTOS PINHEIRO", turma: "4º Ano B" },

    { numero: "0605", nome: "ELLOÁ DE CÁSSIA FERREIRA DA COSTA", turma: "4º Ano B" },
    { numero: "0604", nome: "ELLOÁ DE CÁSSIA FERREIRA DA COSTA", turma: "4º Ano B" },

    { numero: "0607", nome: "ELOAH DE ABREU DA COSTA", turma: "4º Ano B" },
    { numero: "0606", nome: "ELOAH DE ABREU DA COSTA", turma: "4º Ano B" },

    { numero: "0608", nome: "EMANUEL KENEDY DE BRITO BAIA", turma: "4º Ano B" },
    { numero: "0609", nome: "EMANUEL KENEDY DE BRITO BAIA", turma: "4º Ano B" },

    { numero: "0611", nome: "EMMANUELLY VITORIA RODRIGUES NUNES", turma: "4º Ano B" },
    { numero: "0610", nome: "EMMANUELLY VITORIA RODRIGUES NUNES", turma: "4º Ano B" },

    { numero: "0613", nome: "GABRIELLY NEGRÃO ARAUJO", turma: "4º Ano B" },
    { numero: "0612", nome: "GABRIELLY NEGRÃO ARAUJO", turma: "4º Ano B" },

    { numero: "0615", nome: "HEITOR RIBEIRO SANTOS", turma: "4º Ano B" },
    { numero: "0614", nome: "HEITOR RIBEIRO SANTOS", turma: "4º Ano B" },

    { numero: "0617", nome: "IARLEY GOMES CARDIM", turma: "4º Ano B" },
    { numero: "0616", nome: "IARLEY GOMES CARDIM", turma: "4º Ano B" },

    { numero: "0621", nome: "JHERICK NATAN BAIA VAZ", turma: "4º Ano B" },
    { numero: "0620", nome: "JHERICK NATAN BAIA VAZ", turma: "4º Ano B" },

    { numero: "0623", nome: "KAYRO FILIPE GUEDES DE SOUSA", turma: "4º Ano B" },
    { numero: "0622", nome: "KAYRO FILIPE GUEDES DE SOUSA", turma: "4º Ano B" },

    { numero: "0625", nome: "LAURA FONSECA ALVES", turma: "4º Ano B" },
    { numero: "0624", nome: "LAURA FONSECA ALVES", turma: "4º Ano B" },

    { numero: "0627", nome: "MANUELLA SOARES DOS SANTOS", turma: "4º Ano B" },
    { numero: "0626", nome: "MANUELLA SOARES DOS SANTOS", turma: "4º Ano B" },

    { numero: "0629", nome: "MARIELY DE CASSIA PEREIRA PERNA", turma: "4º Ano B" },
    { numero: "0628", nome: "MARIELY DE CASSIA PEREIRA PERNA", turma: "4º Ano B" },

    { numero: "0631", nome: "MATEUS FERREIRA DOS PASSOS", turma: "4º Ano B" },
    { numero: "0630", nome: "MATEUS FERREIRA DOS PASSOS", turma: "4º Ano B" },

    { numero: "0633", nome: "MAURICIO GABRIEL DA SILVA RODRIGUES", turma: "4º Ano B" },
    { numero: "0632", nome: "MAURICIO GABRIEL DA SILVA RODRIGUES", turma: "4º Ano B" },

    { numero: "0635", nome: "NICOLAS ISAQUE DE CAMPOS MACHADO", turma: "4º Ano B" },
    { numero: "0634", nome: "NICOLAS ISAQUE DE CAMPOS MACHADO", turma: "4º Ano B" },

    { numero: "0637", nome: "RAYSSA VITORIA CARVALHO MORAES", turma: "4º Ano B" },
    { numero: "0636", nome: "RAYSSA VITORIA CARVALHO MORAES", turma: "4º Ano B" },

       { numero: "0733", nome: "ALICIA FERNANDA CARDOSO SANTOS", turma: "4º Ano C" },
    { numero: "0732", nome: "ALICIA FERNANDA CARDOSO SANTOS", turma: "4º Ano C" },

    { numero: "0489", nome: "ALICIA MAUES FEITOSA", turma: "4º Ano C" },
    { numero: "0488", nome: "ALICIA MAUES FEITOSA", turma: "4º Ano C" },

    { numero: "0491", nome: "ALLON DE JESUS SILVA DA COSTA", turma: "4º Ano C" },
    { numero: "0490", nome: "ALLON DE JESUS SILVA DA COSTA", turma: "4º Ano C" },

    { numero: "0493", nome: "CLARISSE EMANUELY MORAES GONÇALVES", turma: "4º Ano C" },
    { numero: "0492", nome: "CLARISSE EMANUELY MORAES GONÇALVES", turma: "4º Ano C" },

    { numero: "0495", nome: "DAVI CLEBER VILHENA LIMA", turma: "4º Ano C" },
    { numero: "0494", nome: "DAVI CLEBER VILHENA LIMA", turma: "4º Ano C" },

    { numero: "0497", nome: "DAVI SOUSA RODRIGUES", turma: "4º Ano C" },
    { numero: "0496", nome: "DAVI SOUSA RODRIGUES", turma: "4º Ano C" },

    { numero: "0499", nome: "ENZO BRUNO MATOS DE OLIVEIRA", turma: "4º Ano C" },
    { numero: "0498", nome: "ENZO BRUNO MATOS DE OLIVEIRA", turma: "4º Ano C" },

    { numero: "0501", nome: "ENZO DA SILVA RODRIGUES", turma: "4º Ano C" },
    { numero: "0500", nome: "ENZO DA SILVA RODRIGUES", turma: "4º Ano C" },

    { numero: "0684", nome: "ENZO GABRIEL DA SILVA LIMA", turma: "4º Ano C" },
    { numero: "0683", nome: "ENZO GABRIEL DA SILVA LIMA", turma: "4º Ano C" },

    { numero: "0568", nome: "GABRIELA RODRIGUES SILVA", turma: "4º Ano C" },
    { numero: "0567", nome: "GABRIELA RODRIGUES SILVA", turma: "4º Ano C" },

    { numero: "0570", nome: "HEITOR CAVALCANTE DOS SANTOS", turma: "4º Ano C" },
    { numero: "0569", nome: "HEITOR CAVALCANTE DOS SANTOS", turma: "4º Ano C" },

    { numero: "0572", nome: "JORGE ENRIQUE FONSECA MORAES", turma: "4º Ano C" },
    { numero: "0571", nome: "JORGE ENRIQUE FONSECA MORAES", turma: "4º Ano C" },

    { numero: "0574", nome: "KAUA VILHENA PEREIRA", turma: "4º Ano C" },
    { numero: "0573", nome: "KAUA VILHENA PEREIRA", turma: "4º Ano C" },

    { numero: "0713", nome: "KAYKE DE VASCONCELOS FONSECA", turma: "4º Ano C" },
    { numero: "0638", nome: "KAYKE DE VASCONCELOS FONSECA", turma: "4º Ano C" },

    { numero: "0640", nome: "MANUELLA SENA MARINHO", turma: "4º Ano C" },
    { numero: "0639", nome: "MANUELLA SENA MARINHO", turma: "4º Ano C" },

    { numero: "0642", nome: "MARIA LAURA VILHENA PANTOJA", turma: "4º Ano C" },
    { numero: "0641", nome: "MARIA LAURA VILHENA PANTOJA", turma: "4º Ano C" },

    { numero: "0686", nome: "MAYRA JOAQUINA BARBOSA AZEVEDO", turma: "4º Ano C" },
    { numero: "0685", nome: "MAYRA JOAQUINA BARBOSA AZEVEDO", turma: "4º Ano C" },

    { numero: "0688", nome: "MAYSA LORENA FEIO FARIAS", turma: "4º Ano C" },
    { numero: "0687", nome: "MAYSA LORENA FEIO FARIAS", turma: "4º Ano C" },

    { numero: "0690", nome: "MIKAELLY VITORIA PEREIRA MIRANDA", turma: "4º Ano C" },
    { numero: "0689", nome: "MIKAELLY VITORIA PEREIRA MIRANDA", turma: "4º Ano C" },

    { numero: "0660", nome: "PIETRO NEGRAO MAGNO", turma: "4º Ano C" },
    { numero: "0659", nome: "PIETRO NEGRAO MAGNO", turma: "4º Ano C" },

    { numero: "0644", nome: "RYANNE QUARESMA ALMEIDA", turma: "4º Ano C" },
    { numero: "0643", nome: "RYANNE QUARESMA ALMEIDA", turma: "4º Ano C" },

    { numero: "0646", nome: "SABRINA MENDONCA MAUES", turma: "4º Ano C" },
    { numero: "0645", nome: "SABRINA MENDONCA MAUES", turma: "4º Ano C" },

    { numero: "0648", nome: "SAMYA MACEDO NEGRAO", turma: "4º Ano C" },
    { numero: "0647", nome: "SAMYA MACEDO NEGRAO", turma: "4º Ano C" },

    { numero: "0650", nome: "SAMYRA MENDES SOUSA", turma: "4º Ano C" },
    { numero: "0649", nome: "SAMYRA MENDES SOUSA", turma: "4º Ano C" },

    { numero: "0652", nome: "SOFIA VILHENA FERREIRA", turma: "4º Ano C" },
    { numero: "0651", nome: "SOFIA VILHENA FERREIRA", turma: "4º Ano C" },

    { numero: "0654", nome: "THYAGO DA COSTA GOMES", turma: "4º Ano C" },
    { numero: "0653", nome: "THYAGO DA COSTA GOMES", turma: "4º Ano C" },

    { numero: "0656", nome: "VICTOR DANIEL DE LIMA FERREIRA", turma: "4º Ano C" },
    { numero: "0655", nome: "VICTOR DANIEL DE LIMA FERREIRA", turma: "4º Ano C" },

    { numero: "0658", nome: "WENDELL SAMUEL VIDAL FERREIRA MELO", turma: "4º Ano C" },
    { numero: "0657", nome: "WENDELL SAMUEL VIDAL FERREIRA MELO", turma: "4º Ano C" },

     { numero: "0692", nome: "ALESSANDRO DO NASCIMENTO REGO", turma: "4º Ano D" },
    { numero: "0691", nome: "ALESSANDRO DO NASCIMENTO REGO", turma: "4º Ano D" },

    { numero: "0523", nome: "ANA BEATRIZ BAIA PINHEIRO", turma: "4º Ano D" },
    { numero: "0522", nome: "ANA BEATRIZ BAIA PINHEIRO", turma: "4º Ano D" },

    { numero: "0525", nome: "ANGELLINA DOS PASSOS SOUZA CARDOSO", turma: "4º Ano D" },
    { numero: "0524", nome: "ANGELLINA DOS PASSOS SOUZA CARDOSO", turma: "4º Ano D" },

    { numero: "0527", nome: "ARTHUR DE OLIVEIRA QUARESMA", turma: "4º Ano D" },
    { numero: "0526", nome: "ARTHUR DE OLIVEIRA QUARESMA", turma: "4º Ano D" },

    { numero: "0108", nome: "DAVI LUCAS SILVA BELO", turma: "4º Ano D" },
    { numero: "0107", nome: "DAVI LUCAS SILVA BELO", turma: "4º Ano D" },

    { numero: "0110", nome: "DAVI MARTINS COSTA", turma: "4º Ano D" },
    { numero: "0109", nome: "DAVI MARTINS COSTA", turma: "4º Ano D" },

    { numero: "0112", nome: "EMILLY VITORIA NAHUM CARDOSO", turma: "4º Ano D" },
    { numero: "0111", nome: "EMILLY VITORIA NAHUM CARDOSO", turma: "4º Ano D" },

    { numero: "0694", nome: "ENZO MIGUEL SANTOS DE OLIVEIRA ALMEIDA", turma: "4º Ano D" },
    { numero: "0693", nome: "ENZO MIGUEL SANTOS DE OLIVEIRA ALMEIDA", turma: "4º Ano D" },

    { numero: "0662", nome: "ENZO MIGUEL SILVA DOS SANTOS", turma: "4º Ano D" },
    { numero: "0661", nome: "ENZO MIGUEL SILVA DOS SANTOS", turma: "4º Ano D" },

    { numero: "0664", nome: "GABRIELLY DE JESUS RIBEIRO DA COSTA", turma: "4º Ano D" },
    { numero: "0663", nome: "GABRIELLY DE JESUS RIBEIRO DA COSTA", turma: "4º Ano D" },

    { numero: "0666", nome: "GRAZIELLY FERREIRA MACHADO", turma: "4º Ano D" },
    { numero: "0665", nome: "GRAZIELLY FERREIRA MACHADO", turma: "4º Ano D" },

    { numero: "0668", nome: "HEITOR VAGNER CUNHA FERREIRA", turma: "4º Ano D" },
    { numero: "0667", nome: "HEITOR VAGNER CUNHA FERREIRA", turma: "4º Ano D" },

    { numero: "0670", nome: "HELOISA CARVALHO GONÇALVES", turma: "4º Ano D" },
    { numero: "0669", nome: "HELOISA CARVALHO GONÇALVES", turma: "4º Ano D" },

    { numero: "0672", nome: "ISABELLY PAIXAO BARBOSA DA SILVA", turma: "4º Ano D" },
    { numero: "0671", nome: "ISABELLY PAIXAO BARBOSA DA SILVA", turma: "4º Ano D" },

    { numero: "0674", nome: "JULIA BARBOSA DE ALMEIDA", turma: "4º Ano D" },
    { numero: "0673", nome: "JULIA BARBOSA DE ALMEIDA", turma: "4º Ano D" },

    { numero: "0676", nome: "JULIA SOPHIA FONSECA MELO", turma: "4º Ano D" },
    { numero: "0675", nome: "JULIA SOPHIA FONSECA MELO", turma: "4º Ano D" },

    { numero: "0678", nome: "LEONARDO BARROS SILVA", turma: "4º Ano D" },
    { numero: "0677", nome: "LEONARDO BARROS SILVA", turma: "4º Ano D" },

    { numero: "0680", nome: "LUIZ HENRIQUE DA CUNHA MACIEL", turma: "4º Ano D" },
    { numero: "0679", nome: "LUIZ HENRIQUE DA CUNHA MACIEL", turma: "4º Ano D" },

    { numero: "0682", nome: "MARIA EDUARDA PINHEIRO CARVALHO", turma: "4º Ano D" },
    { numero: "0681", nome: "MARIA EDUARDA PINHEIRO CARVALHO", turma: "4º Ano D" },

    { numero: "0503", nome: "MARIA ELOISY DA SILVA FERREIRA", turma: "4º Ano D" },
    { numero: "0502", nome: "MARIA ELOISY DA SILVA FERREIRA", turma: "4º Ano D" },

    { numero: "0505", nome: "MONIK BELEM DA SILVA", turma: "4º Ano D" },
    { numero: "0504", nome: "MONIK BELEM DA SILVA", turma: "4º Ano D" },

    { numero: "0507", nome: "PRISCILA DOS SANTOS VILHENA", turma: "4º Ano D" },
    { numero: "0506", nome: "PRISCILA DOS SANTOS VILHENA", turma: "4º Ano D" },

    { numero: "0509", nome: "REBECCA ELOANY MACIEL CAVALCANTE", turma: "4º Ano D" },
    { numero: "0508", nome: "REBECCA ELOANY MACIEL CAVALCANTE", turma: "4º Ano D" },

    { numero: "0511", nome: "SAMilly FERREIRA BELO", turma: "4º Ano D" },
    { numero: "0510", nome: "SAMilly FERREIRA BELO", turma: "4º Ano D" },

    { numero: "0513", nome: "SERGIO RICARDO DA COSTA BATISTA", turma: "4º Ano D" },
    { numero: "0512", nome: "SERGIO RICARDO DA COSTA BATISTA", turma: "4º Ano D" },

    { numero: "0515", nome: "SILAS SANTOS SOARES JUNIOR", turma: "4º Ano D" },
    { numero: "0514", nome: "SILAS SANTOS SOARES JUNIOR", turma: "4º Ano D" },

    { numero: "0517", nome: "VINICIUS SENA DA SILVA", turma: "4º Ano D" },
    { numero: "0516", nome: "VINICIUS SENA DA SILVA", turma: "4º Ano D" },

     { numero: "0125", nome: "BRUNA VANDRIELLY SILVA DE ALBUQUERQUE", turma: "5º Ano A" },
    { numero: "0124", nome: "BRUNA VANDRIELLY SILVA DE ALBUQUERQUE", turma: "5º Ano A" },

    { numero: "0123", nome: "CALEBE MORAES VILHENA", turma: "5º Ano A" },
    { numero: "0122", nome: "CALEBE MORAES VILHENA", turma: "5º Ano A" },

    { numero: "0135", nome: "CELINNE KEMYLE SILVA DE SOUSA", turma: "5º Ano A" },
    { numero: "0053", nome: "CELINNE KEMYLE SILVA DE SOUSA", turma: "5º Ano A" },

    { numero: "0055", nome: "CLEYSL A MARTINS LOBATO", turma: "5º Ano A" },
    { numero: "0054", nome: "CLEYSL A MARTINS LOBATO", turma: "5º Ano A" },

    { numero: "0057", nome: "DAFFNY FERNANDA DE ALMEIDA LIMA", turma: "5º Ano A" },
    { numero: "0056", nome: "DAFFNY FERNANDA DE ALMEIDA LIMA", turma: "5º Ano A" },

    { numero: "0060", nome: "ELISA TRINDADE DE ALBUQUERQUE", turma: "5º Ano A" },
    { numero: "0059", nome: "ELISA TRINDADE DE ALBUQUERQUE", turma: "5º Ano A" },

    { numero: "0062", nome: "ENZO GABRIEL LIMA DE SOUSA", turma: "5º Ano A" },
    { numero: "0061", nome: "ENZO GABRIEL LIMA DE SOUSA", turma: "5º Ano A" },

    { numero: "0064", nome: "GLEIDSON MOURÃO DE VILHENA FILHO", turma: "5º Ano A" },
    { numero: "0063", nome: "GLEIDSON MOURÃO DE VILHENA FILHO", turma: "5º Ano A" },

    { numero: "0066", nome: "HEITOR CORDEIRO ARAUJO", turma: "5º Ano A" },
    { numero: "0065", nome: "HEITOR CORDEIRO ARAUJO", turma: "5º Ano A" },

    { numero: "0068", nome: "ISABELLA DIAS MACIEL", turma: "5º Ano A" },
    { numero: "0067", nome: "ISABELLA DIAS MACIEL", turma: "5º Ano A" },

    { numero: "0070", nome: "JEAN LUCAS FERREIRA RIBEIRO", turma: "5º Ano A" },
    { numero: "0069", nome: "JEAN LUCAS FERREIRA RIBEIRO", turma: "5º Ano A" },

    { numero: "0072", nome: "JHULLY DOMINYCK RODRIGUES LOBATO", turma: "5º Ano A" },
    { numero: "0071", nome: "JHULLY DOMINYCK RODRIGUES LOBATO", turma: "5º Ano A" },

    { numero: "0074", nome: "JOAO GABRIEL SENA CUTRIM", turma: "5º Ano A" },
    { numero: "0073", nome: "JOAO GABRIEL SENA CUTRIM", turma: "5º Ano A" },

    { numero: "0076", nome: "JONATA EMANUEL SOUSA FERREIRA", turma: "5º Ano A" },
    { numero: "0075", nome: "JONATA EMANUEL SOUSA FERREIRA", turma: "5º Ano A" },

    { numero: "0078", nome: "JOSIANY SILVA DA SILVA", turma: "5º Ano A" },
    { numero: "0077", nome: "JOSIANY SILVA DA SILVA", turma: "5º Ano A" },

    { numero: "0080", nome: "KEVELLY LUANY FERREIRA SANTOS", turma: "5º Ano A" },
    { numero: "0079", nome: "KEVELLY LUANY FERREIRA SANTOS", turma: "5º Ano A" },

    { numero: "0082", nome: "LARISSA RODRIGUES NEGRÃO", turma: "5º Ano A" },
    { numero: "0081", nome: "LARISSA RODRIGUES NEGRÃO", turma: "5º Ano A" },

    { numero: "0084", nome: "LAYS MORAES DE LIMA", turma: "5º Ano A" },
    { numero: "0083", nome: "LAYS MORAES DE LIMA", turma: "5º Ano A" },

    { numero: "0086", nome: "MARCOS MAKAULEY CORREA SILVA", turma: "5º Ano A" },
    { numero: "0085", nome: "MARCOS MAKAULEY CORREA SILVA", turma: "5º Ano A" },

    { numero: "0088", nome: "MARIA FLOR COSTA BELO", turma: "5º Ano A" },
    { numero: "0087", nome: "MARIA FLOR COSTA BELO", turma: "5º Ano A" },

    { numero: "0090", nome: "MARIA SOFIA GONÇALVES DIAS", turma: "5º Ano A" },
    { numero: "0089", nome: "MARIA SOFIA GONÇALVES DIAS", turma: "5º Ano A" },

    { numero: "0092", nome: "MATHEUS MAKAULEY CORREA SILVA", turma: "5º Ano A" },
    { numero: "0091", nome: "MATHEUS MAKAULEY CORREA SILVA", turma: "5º Ano A" },

    { numero: "0094", nome: "MURILLO RAFAEL CARDOSO FIGUEIREDO", turma: "5º Ano A" },
    { numero: "0093", nome: "MURILLO RAFAEL CARDOSO FIGUEIREDO", turma: "5º Ano A" },

    { numero: "0096", nome: "WEMILLY BIANNY SANTOS DA SILVA", turma: "5º Ano A" },
    { numero: "0095", nome: "WEMILLY BIANNY SANTOS DA SILVA", turma: "5º Ano A" },

    { numero: "0098", nome: "YAGO LIMA SILVA", turma: "5º Ano A" },
    { numero: "0097", nome: "YAGO LIMA SILVA", turma: "5º Ano A" },

    { numero: "0099", nome: "RAYANE GABRIELLY", turma: "5º Ano A" },
    { numero: "0100", nome: "RAYANE GABRIELLY", turma: "5º Ano A" },

     { numero: "0807", nome: "AGHATA DIAS RODRIGUES", turma: "5º Ano B" },
    { numero: "0807", nome: "AGHATA DIAS RODRIGUES", turma: "5º Ano B" },

    { numero: "0809", nome: "ANA SOPHIA BARBOSA PEREIRA", turma: "5º Ano B" },
    { numero: "0808", nome: "ANA SOPHIA BARBOSA PEREIRA", turma: "5º Ano B" },

    { numero: "0813", nome: "ANA VITÓRIA SILVA DO COUTO", turma: "5º Ano B" },
    { numero: "0810", nome: "ANA VITÓRIA SILVA DO COUTO", turma: "5º Ano B" },

    { numero: "0812", nome: "AYLA OLIVA PEREIRA", turma: "5º Ano B" },
    { numero: "0811", nome: "AYLA OLIVA PEREIRA", turma: "5º Ano B" },

    { numero: "0815", nome: "AYLON DANIEL MELO DE ALCÂNTARA", turma: "5º Ano B" },
    { numero: "0814", nome: "AYLON DANIEL MELO DE ALCÂNTARA", turma: "5º Ano B" },

    { numero: "0817", nome: "CARLOS CEZAR MAIA SANTOS", turma: "5º Ano B" },
    { numero: "0816", nome: "CARLOS CEZAR MAIA SANTOS", turma: "5º Ano B" },

    { numero: "0819", nome: "ELIAS LAMEIRA DIAS", turma: "5º Ano B" },
    { numero: "0818", nome: "ELIAS LAMEIRA DIAS", turma: "5º Ano B" },

    { numero: "0821", nome: "ELOAH FERREIRA CORREA", turma: "5º Ano B" },
    { numero: "0820", nome: "ELOAH FERREIRA CORREA", turma: "5º Ano B" },

    { numero: "0530", nome: "EMILLY CAROLYNA FERREIRA DA COSTA", turma: "5º Ano B" },
    { numero: "0058", nome: "EMILLY CAROLYNA FERREIRA DA COSTA", turma: "5º Ano B" },

    { numero: "0528", nome: "FABRICIO KAUAN DE OLIVEIRA RODRIGUES", turma: "5º Ano B" },
    { numero: "0529", nome: "FABRICIO KAUAN DE OLIVEIRA RODRIGUES", turma: "5º Ano B" },

    { numero: "0532", nome: "HYAGO DA SILVA PINHEIRO", turma: "5º Ano B" },
    { numero: "0531", nome: "HYAGO DA SILVA PINHEIRO", turma: "5º Ano B" },

    { numero: "0534", nome: "ISABELLA VITÓRIA SARDINHA DOS SANTOS", turma: "5º Ano B" },
    { numero: "0533", nome: "ISABELLA VITÓRIA SARDINHA DOS SANTOS", turma: "5º Ano B" },

    { numero: "0536", nome: "ISAC PINHEIRO DA SILVA", turma: "5º Ano B" },
    { numero: "0535", nome: "ISAC PINHEIRO DA SILVA", turma: "5º Ano B" },

    { numero: "0538", nome: "JOÃO ARTUR PANTOJA DE MOURA", turma: "5º Ano B" },
    { numero: "0537", nome: "JOÃO ARTUR PANTOJA DE MOURA", turma: "5º Ano B" },

    { numero: "0540", nome: "JOAQUIM BERNARDO PIRES SILVA", turma: "5º Ano B" },
    { numero: "0539", nome: "JOAQUIM BERNARDO PIRES SILVA", turma: "5º Ano B" },

    { numero: "0542", nome: "LAURA KAROLINE FARIAS ROCHA", turma: "5º Ano B" },
    { numero: "0541", nome: "LAURA KAROLINE FARIAS ROCHA", turma: "5º Ano B" },

    { numero: "0544", nome: "LOUISE MORAES CARDOSO", turma: "5º Ano B" },
    { numero: "0543", nome: "LOUISE MORAES CARDOSO", turma: "5º Ano B" },

    { numero: "0546", nome: "LOUISE QUARESMA FARIAS", turma: "5º Ano B" },
    { numero: "0545", nome: "LOUISE QUARESMA FARIAS", turma: "5º Ano B" },

    { numero: "0548", nome: "MARIA EDUARDA OLIVEIRA CORREA", turma: "5º Ano B" },
    { numero: "0547", nome: "MARIA EDUARDA OLIVEIRA CORREA", turma: "5º Ano B" },

    { numero: "0550", nome: "MARIA ELOYSE DIAS FARIAS", turma: "5º Ano B" },
    { numero: "0549", nome: "MARIA ELOYSE DIAS FARIAS", turma: "5º Ano B" },

    { numero: "0552", nome: "MILLENA VILHENA E SILVA", turma: "5º Ano B" },
    { numero: "0551", nome: "MILLENA VILHENA E SILVA", turma: "5º Ano B" },

    { numero: "0553", nome: "MIRELLA KETHELEN FERREIRA COSTA", turma: "5º Ano B" },
    { numero: "0554", nome: "MIRELLA KETHELEN FERREIRA COSTA", turma: "5º Ano B" },

    { numero: "0556", nome: "NALANDA VITORIA DE SOUSA DIAS", turma: "5º Ano B" },
    { numero: "0555", nome: "NALANDA VITORIA DE SOUSA DIAS", turma: "5º Ano B" },

    { numero: "0558", nome: "NAYLA SOFIA CARDOSO DA SILVA", turma: "5º Ano B" },
    { numero: "0557", nome: "NAYLA SOFIA CARDOSO DA SILVA", turma: "5º Ano B" },

    { numero: "0560", nome: "RICARDO MORAES DO CARMO", turma: "5º Ano B" },
    { numero: "0559", nome: "RICARDO MORAES DO CARMO", turma: "5º Ano B" },

    { numero: "0562", nome: "SOFIA DE ALMEIDA LIMA", turma: "5º Ano B" },
    { numero: "0561", nome: "SOFIA DE ALMEIDA LIMA", turma: "5º Ano B" },

    { numero: "0564", nome: "SOPHIE HADASSA RIBEIRO ALVES", turma: "5º Ano B" },
    { numero: "0563", nome: "SOPHIE HADASSA RIBEIRO ALVES", turma: "5º Ano B" },

    { numero: "0566", nome: "YURI GUIMARÃES FARIAS", turma: "5º Ano B" },
    { numero: "0565", nome: "YURI GUIMARÃES FARIAS", turma: "5º Ano B" },

        { numero: "0520", nome: "ADRIELLY RIBEIRO LOBATO", turma: "5º Ano C" },
    { numero: "0521", nome: "ADRIELLY RIBEIRO LOBATO", turma: "5º Ano C" },

    { numero: "0316", nome: "ADRYANE DO NASCIMENTO REGO", turma: "5º Ano C" },
    { numero: "0317", nome: "ADRYANE DO NASCIMENTO REGO", turma: "5º Ano C" },

    { numero: "0314", nome: "ALISON SILVA DE SOUSA", turma: "5º Ano C" },
    { numero: "0315", nome: "ALISON SILVA DE SOUSA", turma: "5º Ano C" },

    { numero: "0482", nome: "ANDREW SMITH COSTA DA SILVA", turma: "5º Ano C" },
    { numero: "0483", nome: "ANDREW SMITH COSTA DA SILVA", turma: "5º Ano C" },

    { numero: "0313", nome: "DAVI DA SILVA FERREIRA", turma: "5º Ano C" },
    { numero: "0486", nome: "DAVI DA SILVA FERREIRA", turma: "5º Ano C" },

    { numero: "0318", nome: "DAVI MARTINS RIBEIRO", turma: "5º Ano C" },
    { numero: "0319", nome: "DAVI MARTINS RIBEIRO", turma: "5º Ano C" },

    { numero: "0484", nome: "DAVI SILVA SILVA", turma: "5º Ano C" },
    { numero: "0485", nome: "DAVI SILVA SILVA", turma: "5º Ano C" },

    { numero: "0153", nome: "ELLIAS DE CARVALHO MAUES", turma: "5º Ano C" },
    { numero: "0154", nome: "ELLIAS DE CARVALHO MAUES", turma: "5º Ano C" },

    { numero: "0147", nome: "EMILLY EMANUELLY PASTANA RIBEIRO", turma: "5º Ano C" },
    { numero: "0148", nome: "EMILLY EMANUELLY PASTANA RIBEIRO", turma: "5º Ano C" },

    { numero: "0149", nome: "GLENDA SOPHIA OLEASTRE DE VILHENA", turma: "5º Ano C" },
    { numero: "0150", nome: "GLENDA SOPHIA OLEASTRE DE VILHENA", turma: "5º Ano C" },

    { numero: "0151", nome: "HENRIQUE GABRIEL PINHEIRO RIBEIRO", turma: "5º Ano C" },
    { numero: "0152", nome: "HENRIQUE GABRIEL PINHEIRO RIBEIRO", turma: "5º Ano C" },

    { numero: "0113", nome: "HILMA MARIA PACHECO CORREA", turma: "5º Ano C" },
    { numero: "0114", nome: "HILMA MARIA PACHECO CORREA", turma: "5º Ano C" },

    { numero: "0115", nome: "JHENYFER KAUANE FERREIRA VILHENA", turma: "5º Ano C" },
    { numero: "0116", nome: "JHENYFER KAUANE FERREIRA VILHENA", turma: "5º Ano C" },

    { numero: "0117", nome: "JOSE MATHEUS MORAES FERREIRA", turma: "5º Ano C" },
    { numero: "0118", nome: "JOSE MATHEUS MORAES FERREIRA", turma: "5º Ano C" },

    { numero: "0119", nome: "KAMILLY SANTOS RODRIGUES", turma: "5º Ano C" },
    { numero: "0805", nome: "KAMILLY SANTOS RODRIGUES", turma: "5º Ano C" },

    { numero: "0105", nome: "MAISE VITORIA MACIEL CARDOSO", turma: "5º Ano C" },
    { numero: "0106", nome: "MAISE VITORIA MACIEL CARDOSO", turma: "5º Ano C" },

    { numero: "0120", nome: "MANUELLA DOS SANTOS RIBEIRO", turma: "5º Ano C" },
    { numero: "0121", nome: "MANUELLA DOS SANTOS RIBEIRO", turma: "5º Ano C" },

    { numero: "0126", nome: "MARCELLY LAIS SANTOS CORREA", turma: "5º Ano C" },
    { numero: "0127", nome: "MARCELLY LAIS SANTOS CORREA", turma: "5º Ano C" },

    { numero: "0128", nome: "MARIA LUIZA MENDES SANTOS", turma: "5º Ano C" },
    { numero: "0129", nome: "MARIA LUIZA MENDES SANTOS", turma: "5º Ano C" },

    { numero: "0130", nome: "MAYSA TELES MAIA", turma: "5º Ano C" },
    { numero: "0131", nome: "MAYSA TELES MAIA", turma: "5º Ano C" },

    { numero: "0132", nome: "PAULA BITENCOURT VILHENA", turma: "5º Ano C" },
    { numero: "0133", nome: "PAULA BITENCOURT VILHENA", turma: "5º Ano C" },

    { numero: "0134", nome: "RYAN LORENZO RIBEIRO GEMAQUE", turma: "5º Ano C" },
    { numero: "0136", nome: "RYAN LORENZO RIBEIRO GEMAQUE", turma: "5º Ano C" },

    { numero: "0137", nome: "SAMUEL NYKOLLAS SANTOS SILVA", turma: "5º Ano C" },
    { numero: "0138", nome: "SAMUEL NYKOLLAS SANTOS SILVA", turma: "5º Ano C" },

    { numero: "0139", nome: "SARAH ZOE RODRIGUES BASTOS", turma: "5º Ano C" },
    { numero: "0140", nome: "SARAH ZOE RODRIGUES BASTOS", turma: "5º Ano C" },

    { numero: "0141", nome: "SOPHIA BEATRIZ SANTOS DA SILVA", turma: "5º Ano C" },
    { numero: "0142", nome: "SOPHIA BEATRIZ SANTOS DA SILVA", turma: "5º Ano C" },

    { numero: "0143", nome: "THAEME FERREIRA MAUES", turma: "5º Ano C" },
    { numero: "0144", nome: "THAEME FERREIRA MAUES", turma: "5º Ano C" },

    { numero: "0145", nome: "WANESSA LEAL PEREIRA", turma: "5º Ano C" },
    { numero: "0146", nome: "WANESSA LEAL PEREIRA", turma: "5º Ano C" },

        { numero: "0925", nome: "AGATHA MARTINS CORREA", turma: "5º Ano D" },
    { numero: "0924", nome: "AGATHA MARTINS CORREA", turma: "5º Ano D" },

    { numero: "0928", nome: "ALICE PINHEIRO VIEGAS", turma: "5º Ano D" },
    { numero: "0926", nome: "ALICE PINHEIRO VIEGAS", turma: "5º Ano D" },

    { numero: "0927", nome: "DAVI LUIS CARDOSO COSTA", turma: "5º Ano D" },
    { numero: "0929", nome: "DAVI LUIS CARDOSO COSTA", turma: "5º Ano D" },

    { numero: "0931", nome: "ELOYSE VICTORIA DOS SANTOS FERREIRA", turma: "5º Ano D" },
    { numero: "0930", nome: "ELOYSE VICTORIA DOS SANTOS FERREIRA", turma: "5º Ano D" },

    { numero: "0934", nome: "EMANUEL MARTINS RIBEIRO", turma: "5º Ano D" },
    { numero: "0932", nome: "EMANUEL MARTINS RIBEIRO", turma: "5º Ano D" },

    { numero: "0935", nome: "EMANUALLY SILVA LOBATO", turma: "5º Ano D" },
    { numero: "0933", nome: "EMANUALLY SILVA LOBATO", turma: "5º Ano D" },

    { numero: "0937", nome: "ENZO GABRIEL SILVA DA SILVA", turma: "5º Ano D" },
    { numero: "0936", nome: "ENZO GABRIEL SILVA DA SILVA", turma: "5º Ano D" },

    { numero: "0939", nome: "FELIPE FERREIRA DA SILVA", turma: "5º Ano D" },
    { numero: "0938", nome: "FELIPE FERREIRA DA SILVA", turma: "5º Ano D" },

    { numero: "0941", nome: "INGRID NAYARA FERREIRA VILHENA", turma: "5º Ano D" },
    { numero: "0940", nome: "INGRID NAYARA FERREIRA VILHENA", turma: "5º Ano D" },

    { numero: "0943", nome: "JESSÉ GABRIEL MORAES VEIGA", turma: "5º Ano D" },
    { numero: "0942", nome: "JESSÉ GABRIEL MORAES VEIGA", turma: "5º Ano D" },

    { numero: "0945", nome: "JHULLY ELOISA NOGUEIRA DA SILVA", turma: "5º Ano D" },
    { numero: "0944", nome: "JHULLY ELOISA NOGUEIRA DA SILVA", turma: "5º Ano D" },

    { numero: "0947", nome: "JOCIANE SILVA DA COSTA", turma: "5º Ano D" },
    { numero: "0946", nome: "JOCIANE SILVA DA COSTA", turma: "5º Ano D" },

    { numero: "0949", nome: "KAUANNE ELLOA COSTA ALVES", turma: "5º Ano D" },
    { numero: "0948", nome: "KAUANNE ELLOA COSTA ALVES", turma: "5º Ano D" },

    { numero: "0951", nome: "LARYSSA EMANUELLE SANTOS GONÇALVES", turma: "5º Ano D" },
    { numero: "0950", nome: "LARYSSA EMANUELLE SANTOS GONÇALVES", turma: "5º Ano D" },

    { numero: "0953", nome: "MARIA ALESSANDRA QUARESMA MORAIS", turma: "5º Ano D" },
    { numero: "0952", nome: "MARIA ALESSANDRA QUARESMA MORAIS", turma: "5º Ano D" },

    { numero: "0955", nome: "MARIA EDUARDA CARVALHO MELO", turma: "5º Ano D" },
    { numero: "0954", nome: "MARIA EDUARDA CARVALHO MELO", turma: "5º Ano D" },

    { numero: "0957", nome: "MARLLON NAHUM MIRANDA", turma: "5º Ano D" },
    { numero: "0956", nome: "MARLLON NAHUM MIRANDA", turma: "5º Ano D" },

    { numero: "0959", nome: "MYLLA ADRIELY REIS SANTOS", turma: "5º Ano D" },
    { numero: "0958", nome: "MYLLA ADRIELY REIS SANTOS", turma: "5º Ano D" },

    { numero: "0961", nome: "NATAN MIRANDA MARTINS", turma: "5º Ano D" },
    { numero: "0960", nome: "NATAN MIRANDA MARTINS", turma: "5º Ano D" },

    { numero: "0963", nome: "NICOLAS DE VASCONCELOS CARDOSO", turma: "5º Ano D" },
    { numero: "0962", nome: "NICOLAS DE VASCONCELOS CARDOSO", turma: "5º Ano D" },

    { numero: "0965", nome: "NICOLAS SERRAO DE MELO", turma: "5º Ano D" },
    { numero: "0964", nome: "NICOLAS SERRAO DE MELO", turma: "5º Ano D" },

    { numero: "0967", nome: "PAULO SAMUEL OLIVEIRA PINHEIRO", turma: "5º Ano D" },
    { numero: "0966", nome: "PAULO SAMUEL OLIVEIRA PINHEIRO", turma: "5º Ano D" },

    { numero: "0969", nome: "RAISSA SENA LOBATO", turma: "5º Ano D" },
    { numero: "0968", nome: "RAISSA SENA LOBATO", turma: "5º Ano D" },

    { numero: "0475", nome: "RAQUEL SOARES DOS SANTOS", turma: "5º Ano D" },
    { numero: "0474", nome: "RAQUEL SOARES DOS SANTOS", turma: "5º Ano D" },

    { numero: "0104", nome: "RUAN MONTEIRO POÇA", turma: "5º Ano D" },
    { numero: "0473", nome: "RUAN MONTEIRO POÇA", turma: "5º Ano D" },

    { numero: "0477", nome: "SEBASTIÃO CLEBER ASSUNÇÃO FARIAS", turma: "5º Ano D" },
    { numero: "0476", nome: "SEBASTIÃO CLEBER ASSUNÇÃO FARIAS", turma: "5º Ano D" },

    { numero: "0479", nome: "SOPHIA PEREIRA CARDOSO", turma: "5º Ano D" },
    { numero: "0478", nome: "SOPHIA PEREIRA CARDOSO", turma: "5º Ano D" },

    { numero: "0481", nome: "VALENTINA ALMEIDA DA SILVA", turma: "5º Ano D" },
    { numero: "0480", nome: "VALENTINA ALMEIDA DA SILVA", turma: "5º Ano D" },
];

const botao = document.getElementById("botaoSortear");
const numero = document.getElementById("numero");
const ganhador = document.getElementById("ganhador");
const turma = document.getElementById("turma");
const resultado = document.getElementById("resultado");

let sorteando = false;

botao.addEventListener("click", function () {

    if (sorteando) return;

    if (participantes.length === 0) {
        ganhador.textContent = "Todos já foram sorteados!";
        return;
    }

    sorteando = true;
    botao.disabled = true;
    botao.textContent = "SORTEANDO...";

    resultado.classList.add("sorteando");

    const indice = Math.floor(Math.random() * participantes.length);
    const sorteado = participantes.splice(indice, 1)[0];

    let velocidade = 50;
    let tempo = 0;

    function animar() {

        const numeroAleatorio = Math.floor(Math.random() * 999) + 1;

        numero.textContent = String(numeroAleatorio).padStart(3, "0");

        tempo += velocidade;

        if (tempo < 3500) {
            velocidade += 15;
            setTimeout(animar, velocidade);
        } else {

            resultado.classList.remove("sorteando");

            numero.textContent = String(sorteado.numero).padStart(3, "0");

            ganhador.textContent = sorteado.nome;
            turma.textContent = "Turma: " + sorteado.turma;

            resultado.classList.add("vencedor");

            botao.textContent = "SORTEAR PRÓXIMO";
            botao.disabled = false;

            sorteando = false;
        }
    }

    ganhador.textContent = "Preparando o resultado...";
    animar();

});