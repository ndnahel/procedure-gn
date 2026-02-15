import React, { useState } from 'react';
import { FileText, Plus, Trash2, Download, AlertCircle, Clock, User, Search } from 'lucide-react';

const infractions = {
  // ==================== STUPÉFIANTS ====================
  "Usage de stupéfiants": {
    articles: ["L3421-1 CSP"],
    questions: [
      "Depuis quand consommez-vous des stupéfiants ?",
      "Quelle est la nature du produit consommé ?",
      "Quelle quantité consommez-vous par jour/semaine ?",
      "Où vous procurez-vous ces produits ?",
      "Avez-vous déjà été interpellé pour des faits similaires ?"
    ]
  },
  "Détention de stupéfiants": {
    articles: ["L3421-1 CSP"],
    questions: [
      "À qui appartiennent ces produits ?",
      "À quoi étaient-ils destinés ?",
      "Depuis quand les détenez-vous ?",
      "Où les avez-vous achetés ?",
      "Combien les avez-vous payés ?"
    ]
  },
  "Cession de stupéfiants": {
    articles: ["L3421-1 CSP"],
    questions: [
      "Depuis quand vendez-vous des stupéfiants ?",
      "À combien de personnes en avez-vous vendu ?",
      "Quel est votre chiffre d'affaires approximatif ?",
      "Où vous approvisionnez-vous ?",
      "Avez-vous des complices ?"
    ]
  },
  "Transport de stupéfiants": {
    articles: ["L3421-1 CSP"],
    questions: [
      "Pour le compte de qui transportiez-vous ces produits ?",
      "Quelle rémunération perceviez-vous ?",
      "Connaissiez-vous la nature des produits transportés ?",
      "Combien de fois avez-vous effectué ce type de transport ?",
      "Quelle était votre destination ?"
    ]
  },
  "Production ou fabrication de stupéfiants": {
    articles: ["L3421-1 CSP"],
    questions: [
      "Quel type de produit fabriquiez-vous ?",
      "Depuis combien de temps cette activité est-elle en place ?",
      "Où vous procurez-vous les produits précurseurs ?",
      "Quelle quantité produisez-vous par mois ?",
      "Travaillez-vous seul ou avec des complices ?",
      "À qui est destinée cette production ?"
    ]
  },
  "Trafic de stupéfiants en bande organisée": {
    articles: ["L3421-1 CSP", "222-34 Code pénal"],
    questions: [
      "Quel est votre rôle dans l'organisation ?",
      "Qui dirige le réseau ?",
      "Depuis combien de temps participez-vous au trafic ?",
      "Quels sont les noms de vos complices ?",
      "Quel chiffre d'affaires générez-vous ?",
      "Comment communiquez-vous entre vous ?"
    ]
  },
  "Provocation à l'usage de stupéfiants": {
    articles: ["L3421-4 CSP"],
    questions: [
      "Avez-vous incité quelqu'un à consommer des stupéfiants ?",
      "De quelle manière avez-vous procédé ?",
      "Combien de personnes avez-vous contactées ?",
      "Dans quel but agissiez-vous ?",
      "Sur quel support avez-vous diffusé votre message ?"
    ]
  },

  // ==================== CODE DE LA ROUTE - ALCOOL ET STUPÉFIANTS ====================
  "Conduite sous l'empire d'un état alcoolique": {
    articles: ["L234-1 Code de la route"],
    questions: [
      "Quelle quantité d'alcool avez-vous consommé ?",
      "À quelle heure avez-vous bu pour la dernière fois ?",
      "Étiez-vous conscient de votre état ?",
      "Pourquoi avez-vous pris le volant ?",
      "Avez-vous déjà été condamné pour des faits similaires ?"
    ]
  },
  "Refus de se soumettre aux vérifications (alcoolémie)": {
    articles: ["L234-8 Code de la route"],
    questions: [
      "Pourquoi avez-vous refusé de souffler ?",
      "Aviez-vous consommé de l'alcool ?",
      "Étiez-vous conscient des conséquences de votre refus ?",
      "Avez-vous un problème de santé vous empêchant de souffler ?"
    ]
  },
  "Conduite après usage de stupéfiants": {
    articles: ["L235-1 Code de la route"],
    questions: [
      "Quel produit avez-vous consommé ?",
      "Quand l'avez-vous consommé ?",
      "Quelle quantité avez-vous consommée ?",
      "Étiez-vous conscient des effets sur votre conduite ?",
      "Pourquoi avez-vous pris le volant ?"
    ]
  },
  "Refus de dépistage de stupéfiants": {
    articles: ["L235-3 Code de la route"],
    questions: [
      "Pourquoi avez-vous refusé le dépistage ?",
      "Aviez-vous consommé des stupéfiants ?",
      "Étiez-vous conscient des conséquences ?",
      "Avez-vous un problème de santé ?"
    ]
  },
  "Conduite en état d'ivresse manifeste": {
    articles: ["L234-2 Code de la route"],
    questions: [
      "Quelle quantité d'alcool avez-vous consommée ?",
      "Êtes-vous conscient que vous ne pouviez plus conduire ?",
      "Où vous rendiez-vous ?",
      "Quelqu'un aurait-il pu conduire à votre place ?",
      "Avez-vous déjà été sanctionné pour conduite en état alcoolique ?"
    ]
  },

  // ==================== CODE DE LA ROUTE - PERMIS ET ASSURANCE ====================
  "Conduite sans permis": {
    articles: ["L221-2 Code de la route"],
    questions: [
      "Êtes-vous titulaire du permis de conduire ?",
      "Avez-vous déjà passé le permis ?",
      "Depuis combien de temps conduisez-vous sans permis ?",
      "À qui appartient le véhicule ?",
      "Pourquoi conduisiez-vous sans permis ?"
    ]
  },
  "Conduite malgré suspension/annulation du permis": {
    articles: ["L224-16 Code de la route"],
    questions: [
      "Étiez-vous au courant de la suspension de votre permis ?",
      "Quand votre permis a-t-il été suspendu ?",
      "Pour quelle raison votre permis a-t-il été suspendu ?",
      "Combien de fois avez-vous conduit depuis la suspension ?",
      "Étiez-vous conscient des risques ?"
    ]
  },
  "Défaut d'assurance": {
    articles: ["L324-2 Code des assurances"],
    questions: [
      "Pourquoi n'avez-vous pas souscrit d'assurance ?",
      "Depuis combien de temps le véhicule n'est-il pas assuré ?",
      "Étiez-vous conscient de rouler sans assurance ?",
      "À qui appartient le véhicule ?",
      "Avez-vous les moyens de souscrire une assurance ?"
    ]
  },
  "Prêt de véhicule à une personne non assurée": {
    articles: ["L324-3 Code des assurances"],
    questions: [
      "Saviez-vous que cette personne n'était pas assurée ?",
      "Pourquoi avez-vous prêté votre véhicule ?",
      "Quel lien entretenez-vous avec le conducteur ?",
      "Aviez-vous vérifié son assurance ?"
    ]
  },

  // ==================== CODE DE LA ROUTE - INFRACTIONS DIVERSES ====================
  "Refus d'obtempérer": {
    articles: ["L233-1 Code de la route"],
    questions: [
      "Pourquoi n'avez-vous pas obéi aux sommations ?",
      "Avez-vous vu nos signaux lumineux et sonores ?",
      "Où vous rendiez-vous ?",
      "Aviez-vous quelque chose à cacher ?",
      "Étiez-vous sous l'emprise de substances ?",
      "Reconnaissez-vous avoir mis en danger les autres usagers ?"
    ]
  },
  "Délit de fuite": {
    articles: ["L231-1 Code de la route"],
    questions: [
      "Pourquoi avez-vous quitté les lieux de l'accident ?",
      "Étiez-vous conscient d'avoir causé un accident ?",
      "Aviez-vous consommé de l'alcool ou des stupéfiants ?",
      "Où vous êtes-vous rendu après l'accident ?",
      "Pourquoi n'avez-vous pas porté secours ?"
    ]
  },
  "Grand excès de vitesse (≥50 km/h)": {
    articles: ["L413-3 Code de la route"],
    questions: [
      "À quelle vitesse rouliez-vous selon vous ?",
      "Étiez-vous conscient de la limitation ?",
      "Pourquoi rouliez-vous si vite ?",
      "Où vous rendiez-vous avec une telle urgence ?",
      "Reconnaissez-vous avoir mis en danger les autres ?"
    ]
  },
  "Usage du téléphone causant un accident": {
    articles: ["L223-1 Code de la route"],
    questions: [
      "Utilisiez-vous votre téléphone au moment de l'accident ?",
      "Que faisiez-vous avec votre téléphone ?",
      "Reconnaissez-vous que cela a causé l'accident ?",
      "Avez-vous l'habitude d'utiliser votre téléphone en conduisant ?"
    ]
  },
  "Homicide involontaire par conducteur": {
    articles: ["221-6-1 Code pénal"],
    questions: [
      "Que s'est-il passé au moment de l'accident ?",
      "À quelle vitesse rouliez-vous ?",
      "Aviez-vous consommé de l'alcool ou des stupéfiants ?",
      "Respectiez-vous le Code de la route ?",
      "Regrettez-vous ce qui s'est passé ?",
      "Avez-vous porté secours à la victime ?"
    ]
  },
  "Blessures involontaires par conducteur": {
    articles: ["222-19-1 Code pénal"],
    questions: [
      "Comment l'accident s'est-il produit ?",
      "Respectiez-vous les règles de circulation ?",
      "Aviez-vous vu la victime avant le choc ?",
      "À quelle vitesse rouliez-vous ?",
      "Avez-vous immédiatement porté secours ?"
    ]
  },
  "Mise en danger de la vie d'autrui": {
    articles: ["223-1 Code pénal"],
    questions: [
      "Étiez-vous conscient du danger de votre comportement ?",
      "Quelle infraction avez-vous commise ?",
      "Pourquoi avez-vous pris ce risque ?",
      "D'autres personnes étaient-elles présentes ?"
    ]
  },

  // ==================== ATTEINTES VOLONTAIRES À L'INTÉGRITÉ ====================
  "Violences volontaires ayant entraîné une ITT ≤ 8 jours": {
    articles: ["222-13 Code pénal"],
    questions: [
      "Pourquoi avez-vous frappé cette personne ?",
      "Connaissiez-vous la victime ?",
      "Y avait-il un différend entre vous ?",
      "Aviez-vous consommé de l'alcool ou des stupéfiants ?",
      "Regrettez-vous votre geste ?",
      "Combien de coups avez-vous porté ?"
    ]
  },
  "Violences volontaires ayant entraîné une ITT > 8 jours": {
    articles: ["222-11 Code pénal", "222-12 Code pénal"],
    questions: [
      "Pourquoi avez-vous agressé cette personne ?",
      "Étiez-vous conscient de la gravité des coups portés ?",
      "Quel était votre intention ?",
      "Connaissiez-vous la victime ?",
      "Regrettez-vous les blessures causées ?"
    ]
  },
  "Violences conjugales": {
    articles: ["222-13 Code pénal"],
    questions: [
      "Reconnaissez-vous avoir frappé votre conjoint(e) ?",
      "Depuis combien de temps ces violences durent-elles ?",
      "À quelle fréquence cela se produit-il ?",
      "Y a-t-il des enfants témoins ?",
      "Avez-vous déjà été condamné pour des faits similaires ?",
      "Êtes-vous prêt à suivre un suivi psychologique ?"
    ]
  },
  "Menaces de mort": {
    articles: ["222-17 Code pénal"],
    questions: [
      "Quelles menaces avez-vous proférées exactement ?",
      "Pourquoi avez-vous menacé cette personne ?",
      "Aviez-vous l'intention de mettre vos menaces à exécution ?",
      "Connaissiez-vous la victime ?",
      "Regrettez-vous vos paroles ?"
    ]
  },
  "Administration de substances nuisibles": {
    articles: ["222-15 Code pénal"],
    questions: [
      "Quelle substance avez-vous administré ?",
      "Dans quel but avez-vous fait cela ?",
      "La victime était-elle consentante ?",
      "Où vous êtes-vous procuré cette substance ?",
      "Étiez-vous conscient des risques ?"
    ]
  },
  "Violences habituelles sur mineur de 15 ans": {
    articles: ["222-14 Code pénal"],
    questions: [
      "Depuis combien de temps ces violences ont-elles lieu ?",
      "À quelle fréquence frappez-vous l'enfant ?",
      "Quel lien entretenez-vous avec la victime ?",
      "D'autres personnes sont-elles au courant ?",
      "Reconnaissez-vous les faits ?",
      "Êtes-vous prêt à suivre un accompagnement ?"
    ]
  },
  "Violences avec arme": {
    articles: ["222-12 Code pénal", "222-13 Code pénal"],
    questions: [
      "Quelle arme avez-vous utilisée ?",
      "Pourquoi étiez-vous armé ?",
      "Aviez-vous l'intention de vous en servir ?",
      "Où vous êtes-vous procuré cette arme ?",
      "Combien de coups avez-vous porté ?"
    ]
  },
  "Violences ayant entraîné une mutilation ou infirmité permanente": {
    articles: ["222-9 Code pénal", "222-10 Code pénal"],
    questions: [
      "Quelle était votre intention en frappant la victime ?",
      "Étiez-vous conscient que vous pourriez causer une infirmité ?",
      "Quel type de coups avez-vous porté ?",
      "Pourquoi avez-vous agi avec une telle violence ?",
      "Regrettez-vous les conséquences de vos actes ?",
      "Connaissiez-vous la victime ?"
    ]
  },
  "Torture et actes de barbarie": {
    articles: ["222-1 Code pénal"],
    questions: [
      "Quels actes avez-vous commis sur la victime ?",
      "Pendant combien de temps cela a-t-il duré ?",
      "Pourquoi avez-vous infligé de telles souffrances ?",
      "Étiez-vous seul ou accompagné ?",
      "La victime était-elle séquestrée ?",
      "Reconnaissez-vous la gravité de vos actes ?"
    ]
  },
  "Menaces avec arme": {
    articles: ["222-18 Code pénal"],
    questions: [
      "Pourquoi étiez-vous armé ?",
      "Quelles menaces avez-vous proférées ?",
      "Aviez-vous l'intention d'utiliser l'arme ?",
      "Connaissiez-vous la victime ?",
      "Qu'est-ce qui a motivé vos menaces ?"
    ]
  },

  // ==================== ATTEINTES AUX BIENS ====================
  "Vol simple": {
    articles: ["311-1 Code pénal"],
    questions: [
      "Qu'avez-vous volé exactement ?",
      "Pourquoi avez-vous commis ce vol ?",
      "Qu'avez-vous fait de l'objet volé ?",
      "Avez-vous agi seul ?",
      "Avez-vous déjà commis d'autres vols ?",
      "Êtes-vous dans une situation financière difficile ?"
    ]
  },
  "Vol avec effraction": {
    articles: ["311-4 Code pénal"],
    questions: [
      "Comment êtes-vous entré dans les lieux ?",
      "Quel outil avez-vous utilisé pour forcer l'entrée ?",
      "Aviez-vous repéré les lieux au préalable ?",
      "Avez-vous agi seul ou avec des complices ?",
      "Qu'avez-vous dérobé ?"
    ]
  },
  "Vol en réunion": {
    articles: ["311-4 Code pénal"],
    questions: [
      "Qui étaient vos complices ?",
      "Comment vous êtes-vous organisés ?",
      "Qui a eu l'idée de ce vol ?",
      "Comment avez-vous partagé le butin ?",
      "Aviez-vous déjà commis des vols ensemble ?"
    ]
  },
  "Vol avec violence": {
    articles: ["311-8 Code pénal"],
    questions: [
      "Pourquoi avez-vous utilisé la violence ?",
      "Étiez-vous armé ?",
      "Aviez-vous prémédité ce vol ?",
      "Qu'avez-vous fait des objets volés ?",
      "Regrettez-vous d'avoir blessé la victime ?"
    ]
  },
  "Recel de vol": {
    articles: ["321-1 Code pénal"],
    questions: [
      "Saviez-vous que ces objets provenaient d'un vol ?",
      "Qui vous a proposé ces objets ?",
      "Combien les avez-vous payés ?",
      "Qu'en avez-vous fait ?",
      "Avez-vous déjà reçu d'autres objets volés ?"
    ]
  },
  "Dégradation, destruction": {
    articles: ["322-1 Code pénal"],
    questions: [
      "Pourquoi avez-vous dégradé ce bien ?",
      "Connaissiez-vous le propriétaire ?",
      "Y avait-il un différend ?",
      "Étiez-vous sous l'emprise de l'alcool ?",
      "Êtes-vous prêt à réparer les dommages ?"
    ]
  },
  "Vol à la tire": {
    articles: ["311-1 Code pénal", "311-4 Code pénal"],
    questions: [
      "Où avez-vous commis le vol ?",
      "Comment avez-vous procédé ?",
      "Combien de fois avez-vous déjà commis ce type de vol ?",
      "Qu'avez-vous fait de l'objet volé ?",
      "Agissiez-vous seul ou en groupe ?"
    ]
  },
  "Cambriolage": {
    articles: ["311-4 Code pénal"],
    questions: [
      "Comment avez-vous pénétré dans les lieux ?",
      "Aviez-vous repéré les lieux avant ?",
      "Qu'avez-vous dérobé ?",
      "Où avez-vous revendu ou caché le butin ?",
      "Avez-vous des complices ?",
      "Combien de cambriolages avez-vous commis ?"
    ]
  },
  "Vol avec arme": {
    articles: ["311-8 Code pénal"],
    questions: [
      "Quelle arme déteniez-vous ?",
      "Pourquoi étiez-vous armé ?",
      "Avez-vous menacé la victime avec l'arme ?",
      "Aviez-vous l'intention de l'utiliser ?",
      "Qui a eu l'idée d'utiliser une arme ?"
    ]
  },
  "Extorsion": {
    articles: ["312-1 Code pénal"],
    questions: [
      "Qu'avez-vous exigé de la victime ?",
      "Comment l'avez-vous menacée ?",
      "Pourquoi avez-vous eu recours à l'extorsion ?",
      "Combien avez-vous obtenu ?",
      "Avez-vous déjà commis des extorsions ?"
    ]
  },
  "Destruction, dégradation par incendie": {
    articles: ["322-6 Code pénal"],
    questions: [
      "Pourquoi avez-vous mis le feu ?",
      "Comment avez-vous procédé ?",
      "Étiez-vous conscient des risques pour les personnes ?",
      "Connaissiez-vous le propriétaire du bien ?",
      "Regrettez-vous votre acte ?"
    ]
  },
  "Destruction de bien par substance explosive": {
    articles: ["322-8 Code pénal"],
    questions: [
      "Quelle substance avez-vous utilisée ?",
      "Comment vous l'êtes-vous procurée ?",
      "Pourquoi avez-vous détruit ce bien ?",
      "Étiez-vous seul ?",
      "Aviez-vous conscience du danger ?"
    ]
  },

  // ==================== INFRACTIONS SEXUELLES ====================
  "Agression sexuelle": {
    articles: ["222-27 Code pénal"],
    questions: [
      "Que s'est-il passé avec la victime ?",
      "La victime était-elle consentante ?",
      "Connaissiez-vous la victime ?",
      "Aviez-vous consommé de l'alcool ou des stupéfiants ?",
      "Reconnaissez-vous les faits ?",
      "Où et quand cela s'est-il produit ?"
    ]
  },
  "Viol": {
    articles: ["222-23 Code pénal"],
    questions: [
      "Que s'est-il passé avec la victime ?",
      "La victime était-elle consentante ?",
      "Comment avez-vous contraint la victime ?",
      "Connaissiez-vous la victime avant les faits ?",
      "Reconnaissez-vous avoir commis un viol ?",
      "Où et quand cela s'est-il déroulé ?"
    ]
  },
  "Viol sur mineur de 15 ans": {
    articles: ["222-23 Code pénal", "222-24 Code pénal"],
    questions: [
      "Quel âge a la victime ?",
      "Quel lien entretenez-vous avec elle ?",
      "Que s'est-il passé exactement ?",
      "Depuis combien de temps cela dure-t-il ?",
      "D'autres personnes sont-elles au courant ?",
      "Reconnaissez-vous les faits ?"
    ]
  },
  "Exhibition sexuelle": {
    articles: ["222-32 Code pénal"],
    questions: [
      "Où vous êtes-vous exhibé ?",
      "Y avait-il des témoins ?",
      "Pourquoi avez-vous fait cela ?",
      "Avez-vous déjà commis des faits similaires ?",
      "Étiez-vous conscient d'être vu ?"
    ]
  },
  "Harcèlement sexuel": {
    articles: ["222-33 Code pénal"],
    questions: [
      "Quels propos ou gestes avez-vous tenus envers la victime ?",
      "Depuis combien de temps cela dure-t-il ?",
      "Quel lien entretenez-vous avec la victime ?",
      "Étiez-vous conscient du caractère déplacé de vos actes ?",
      "Reconnaissez-vous avoir harcelé cette personne ?"
    ]
  },
  "Corruption de mineur": {
    articles: ["227-22 Code pénal"],
    questions: [
      "Quel âge a le mineur concerné ?",
      "Quels actes avez-vous organisés ou assistés ?",
      "Comment avez-vous rencontré ce mineur ?",
      "Depuis combien de temps cela dure-t-il ?",
      "D'autres personnes sont-elles impliquées ?"
    ]
  },
  "Atteinte sexuelle sur mineur de 15 ans": {
    articles: ["227-25 Code pénal"],
    questions: [
      "Quel âge avait la victime au moment des faits ?",
      "Comment avez-vous rencontré cette personne ?",
      "Que s'est-il passé entre vous ?",
      "La victime était-elle consentante selon vous ?",
      "Reconnaissez-vous avoir eu des relations avec un mineur ?"
    ]
  },
  "Diffusion d'images à caractère pédopornographique": {
    articles: ["227-23 Code pénal"],
    questions: [
      "Où avez-vous obtenu ces images ?",
      "Combien d'images ou vidéos détenez-vous ?",
      "Avez-vous diffusé ces contenus ?",
      "Sur quels supports conserviez-vous ces fichiers ?",
      "Depuis combien de temps détenez-vous ces images ?"
    ]
  },

  // ==================== PORT D'ARMES ====================
  "Port d'arme de catégorie B sans autorisation": {
    articles: ["L312-1 CSI"],
    questions: [
      "Depuis quand possédez-vous cette arme ?",
      "Où l'avez-vous obtenue ?",
      "Avez-vous un permis de port d'arme ?",
      "Pourquoi portiez-vous cette arme sur vous ?",
      "L'arme est-elle chargée ?"
    ]
  },
  "Port d'arme de catégorie D sans motif légitime": {
    articles: ["L317-1 CSI", "R311-1 CSI"],
    questions: [
      "Pourquoi portiez-vous cette arme ?",
      "Depuis combien de temps la possédez-vous ?",
      "Où l'avez-vous achetée ?",
      "Avez-vous d'autres armes chez vous ?",
      "Étiez-vous conscient qu'il est interdit de porter ce type d'arme ?"
    ]
  },
  "Détention d'arme prohibée (catégorie A)": {
    articles: ["L312-1 CSI"],
    questions: [
      "Comment vous êtes-vous procuré cette arme ?",
      "Depuis combien de temps la détenez-vous ?",
      "À quoi devait-elle servir ?",
      "Avez-vous d'autres armes prohibées ?",
      "Étiez-vous conscient de l'interdiction ?"
    ]
  },
  "Acquisition et détention d'arme sans autorisation": {
    articles: ["L312-2 CSI"],
    questions: [
      "Comment avez-vous acquis cette arme ?",
      "Où la conserviez-vous ?",
      "Depuis combien de temps la détenez-vous ?",
      "Pourquoi ne l'avez-vous pas déclarée ?",
      "Possédez-vous d'autres armes ?"
    ]
  },
  "Cession d'arme à personne non autorisée": {
    articles: ["L312-10 CSI"],
    questions: [
      "À qui avez-vous vendu ou donné cette arme ?",
      "Saviez-vous que cette personne n'était pas autorisée ?",
      "Combien avez-vous perçu pour cette vente ?",
      "Avez-vous déjà vendu d'autres armes ?",
      "Où vous êtes-vous procuré cette arme ?"
    ]
  },

  // ==================== OUTRAGES ET RÉBELLION ====================
  "Outrage à personne dépositaire de l'autorité publique": {
    articles: ["433-5 Code pénal"],
    questions: [
      "Quelles paroles avez-vous prononcées exactement ?",
      "Pourquoi avez-vous insulté les forces de l'ordre ?",
      "Étiez-vous sous l'emprise de l'alcool ?",
      "Regrettez-vous vos propos ?",
      "Avez-vous déjà été condamné pour outrage ?"
    ]
  },
  "Rébellion": {
    articles: ["433-6 Code pénal", "433-7 Code pénal"],
    questions: [
      "Pourquoi avez-vous résisté lors de votre interpellation ?",
      "Avez-vous frappé les agents ?",
      "Étiez-vous sous l'emprise de substances ?",
      "Regrettez-vous votre comportement ?",
      "Reconnaissez-vous avoir mis en danger les agents ?"
    ]
  },
  "Menaces ou violences sur personne dépositaire de l'autorité": {
    articles: ["433-3 Code pénal"],
    questions: [
      "Qu'elles menaces avez-vous proférées ?",
      "Pourquoi vous en êtes-vous pris aux agents ?",
      "Aviez-vous l'intention de passer à l'acte ?",
      "Regrettez-vous vos actes ?"
    ]
  },
  "Outrage sexiste": {
    articles: ["621-1 Code pénal"],
    questions: [
      "Quels propos avez-vous tenus ?",
      "Pourquoi avez-vous dit cela ?",
      "Étiez-vous conscient du caractère outrageant ?",
      "Regrettez-vous vos paroles ?",
      "Aviez-vous consommé de l'alcool ?"
    ]
  },
  // ==================== ATTEINTES À LA CONFIANCE PUBLIQUE ====================
  "Escroquerie": {
    articles: ["313-1 Code pénal"],
    questions: [
      "Comment avez-vous procédé pour tromper la victime ?",
      "Combien de personnes avez-vous escroquées ?",
      "Quel montant avez-vous obtenu ?",
      "Qu'avez-vous fait de l'argent ?",
      "Aviez-vous des complices ?"
    ]
  },
  "Abus de confiance": {
    articles: ["314-1 Code pénal"],
    questions: [
      "Pourquoi avez-vous détourné ces biens ?",
      "Qu'en avez-vous fait ?",
      "La victime vous avait-elle fait confiance ?",
      "Comptez-vous restituer les biens ?",
      "Regrettez-vous votre acte ?"
    ]
  },
  "Faux et usage de faux": {
    articles: ["441-1 Code pénal"],
    questions: [
      "Quel document avez-vous falsifié ?",
      "Comment avez-vous procédé ?",
      "Pourquoi avez-vous fait cela ?",
      "Combien de fois avez-vous utilisé ce faux document ?",
      "Qui vous a aidé à le fabriquer ?"
    ]
  },
  "Usurpation d'identité": {
    articles: ["226-4-1 Code pénal"],
    questions: [
      "L'identité de qui avez-vous usurpée ?",
      "Comment vous êtes-vous procuré ces informations ?",
      "Dans quel but avez-vous usurpé cette identité ?",
      "Combien de fois avez-vous utilisé cette fausse identité ?",
      "Quel préjudice avez-vous causé ?"
    ]
  },
  "Escroquerie en bande organisée": {
    articles: ["313-1 Code pénal", "313-2 Code pénal"],
    questions: [
      "Quel est votre rôle dans l'organisation ?",
      "Qui sont vos complices ?",
      "Combien de victimes avez-vous escroquées ?",
      "Quel est le montant total du préjudice ?",
      "Comment vous partagez-vous l'argent ?",
      "Depuis combien de temps cette organisation existe-t-elle ?"
    ]
  },
  "Blanchiment d'argent": {
    articles: ["324-1 Code pénal"],
    questions: [
      "D'où proviennent les fonds que vous avez blanchis ?",
      "Comment avez-vous procédé ?",
      "Quel montant avez-vous blanchi ?",
      "Qui vous a demandé de le faire ?",
      "Quelle commission avez-vous perçue ?",
      "Combien de fois avez-vous effectué ce type d'opération ?"
    ]
  },
  // ==================== ATTEINTES À LA VIE PRIVÉE ====================
  "Violation de domicile": {
    articles: ["226-4 Code pénal"],
    questions: [
      "Pourquoi êtes-vous entré dans ce domicile ?",
      "Comment êtes-vous entré ?",
      "Connaissiez-vous les occupants ?",
      "Combien de temps êtes-vous resté ?",
      "Qu'avez-vous fait à l'intérieur ?"
    ]
  },
  "Harcèlement": {
    articles: ["222-33 Code pénal"],
    questions: [
      "Depuis combien de temps harcelez-vous cette personne ?",
      "Par quels moyens (SMS, appels, réseaux sociaux) ?",
      "Pourquoi agissez-vous ainsi ?",
      "Combien de messages avez-vous envoyés ?",
      "Étiez-vous conscient du mal causé ?"
    ]
  },
  "Atteinte à la vie privée par fixation d'image": {
    articles: ["226-1 Code pénal"],
    questions: [
      "Pourquoi avez-vous photographié/filmé cette personne ?",
      "Qu'avez-vous fait des images ?",
      "Les avez-vous diffusées ?",
      "La personne était-elle consentante ?",
      "Où se trouvait la personne ?"
    ]
  },
  "Diffusion d'images sans consentement": {
    articles: ["226-1 Code pénal", "226-2 Code pénal"],
    questions: [
      "Sur quel support avez-vous diffusé ces images ?",
      "Combien de personnes ont eu accès à ces images ?",
      "Pourquoi avez-vous diffusé ces images ?",
      "La personne concernée était-elle d'accord ?",
      "Avez-vous conscience du préjudice causé ?"
    ]
  },
  "Atteinte au secret des correspondances": {
    articles: ["226-15 Code pénal"],
    questions: [
      "Quelles correspondances avez-vous interceptées ?",
      "Comment avez-vous procédé ?",
      "Pourquoi avez-vous consulté ces messages ?",
      "Qu'avez-vous fait des informations obtenues ?",
      "Connaissiez-vous la personne concernée ?"
    ]
  },
  "Dénonciation calomnieuse": {
    articles: ["226-10 Code pénal"],
    questions: [
      "Qui avez-vous dénoncé ?",
      "De quels faits l'avez-vous accusé ?",
      "Saviez-vous que ces accusations étaient fausses ?",
      "Pourquoi avez-vous fait cette dénonciation ?",
      "À quelle autorité l'avez-vous faite ?"
    ]
  },
  "Séquestration": {
    articles: ["224-1 Code pénal"],
    questions: [
      "Où avez-vous retenu la victime ?",
      "Pendant combien de temps ?",
      "Pourquoi l'avez-vous séquestrée ?",
      "Comment l'avez-vous empêchée de partir ?",
      "Étiez-vous seul ou accompagné ?",
      "Qu'exigiez-vous pour la libérer ?"
    ]
  },
  // ==================== TRAVAIL DISSIMULÉ ====================
  "Travail dissimulé": {
    articles: ["L8221-5 Code du travail"],
    questions: [
      "Depuis quand travaillez-vous sans être déclaré ?",
      "Quel est votre salaire ?",
      "Combien d'heures travaillez-vous par semaine ?",
      "Pourquoi acceptez-vous de travailler au noir ?",
      "Connaissez-vous d'autres personnes dans cette situation ?"
    ]
  },
  "Emploi d'étranger sans titre de travail": {
    articles: ["L8251-1 Code du travail"],
    questions: [
      "Depuis quand employez-vous cette personne ?",
      "Combien de personnes employez-vous illégalement ?",
      "Quel salaire leur versez-vous ?",
      "Pourquoi ne les avez-vous pas déclarés ?",
      "Êtes-vous conscient des sanctions encourues ?"
    ]
  },
  "Marchandage": {
    articles: ["L8231-1 Code du travail"],
    questions: [
      "Combien de travailleurs avez-vous mis à disposition ?",
      "À quel prix louez-vous leur main d'œuvre ?",
      "Depuis combien de temps exercez-vous cette activité ?",
      "Où recrutiez-vous ces personnes ?",
      "Quel bénéfice en retirez-vous ?"
    ]
  },
  "Prêt illicite de main d'œuvre": {
    articles: ["L8241-1 Code du travail"],
    questions: [
      "À qui avez-vous prêté ces salariés ?",
      "Quel montant facturez-vous ?",
      "Depuis combien de temps faites-vous cela ?",
      "Les salariés sont-ils au courant ?",
      "Disposez-vous des autorisations nécessaires ?"
    ]
  },
  // ==================== ÉTRANGERS / CESEDA ====================
  "Non-respect d'une obligation de quitter le territoire": {
    articles: ["L624-1 CESEDA"],
    questions: [
      "Pourquoi n'avez-vous pas quitté le territoire ?",
      "Depuis combien de temps êtes-vous en situation irrégulière ?",
      "Avez-vous fait des démarches pour régulariser votre situation ?",
      "Où viviez-vous ?",
      "Comment subveniez-vous à vos besoins ?"
    ]
  },
  "Séjour irrégulier en France": {
    articles: ["L621-1 CESEDA"],
    questions: [
      "Depuis quand êtes-vous sur le territoire français ?",
      "Comment êtes-vous entré en France ?",
      "Avez-vous déjà déposé une demande de titre de séjour ?",
      "Où résidez-vous actuellement ?",
      "Exercez-vous une activité professionnelle ?"
    ]
  },
  "Aide à l'entrée et au séjour irrégulier": {
    articles: ["L823-1 CESEDA"],
    questions: [
      "Combien de personnes avez-vous aidées ?",
      "Comment les avez-vous aidées à entrer en France ?",
      "Quelle rémunération perceviez-vous ?",
      "Depuis combien de temps exercez-vous cette activité ?",
      "Faites-vous partie d'un réseau organisé ?"
    ]
  },
  "Entrée irrégulière sur le territoire": {
    articles: ["L621-2 CESEDA"],
    questions: [
      "Comment êtes-vous entré sur le territoire ?",
      "Quand êtes-vous arrivé en France ?",
      "Quelqu'un vous a-t-il aidé à passer la frontière ?",
      "Quel était votre itinéraire ?",
      "Avez-vous payé un passeur ?"
    ]
  },
  // ==================== CYBERCRIMINALITÉ ====================
  "Accès frauduleux à un système informatique": {
    articles: ["323-1 Code pénal"],
    questions: [
      "À quel système avez-vous accédé ?",
      "Comment avez-vous procédé ?",
      "Pourquoi avez-vous fait cela ?",
      "Qu'avez-vous fait une fois à l'intérieur ?",
      "Combien de fois avez-vous accédé à ce système ?"
    ]
  },
  "Atteinte à un système de traitement automatisé de données": {
    articles: ["323-3 Code pénal"],
    questions: [
      "Quelles données avez-vous modifiées ou supprimées ?",
      "Comment avez-vous accédé au système ?",
      "Quel était votre objectif ?",
      "Avez-vous agi seul ?",
      "Quel préjudice avez-vous causé ?"
    ]
  },
  "Détention frauduleuse de données informatiques": {
    articles: ["323-3-1 Code pénal"],
    questions: [
      "Quelles données déteniez-vous ?",
      "Comment vous les êtes-vous procurées ?",
      "Dans quel but les conserviez-vous ?",
      "Avez-vous diffusé ces données ?",
      "Depuis combien de temps les détenez-vous ?"
    ]
  },
  "Escroquerie en ligne": {
    articles: ["313-1 Code pénal"],
    questions: [
      "Quel type d'escroquerie avez-vous commise ?",
      "Sur quel site ou plateforme ?",
      "Combien de victimes avez-vous escroquées ?",
      "Quel montant avez-vous obtenu ?",
      "Comment procédiez-vous pour tromper les victimes ?"
    ]
  },
  "Hameçonnage (phishing)": {
    articles: ["323-1 Code pénal", "313-1 Code pénal"],
    questions: [
      "Combien de messages avez-vous envoyés ?",
      "Quel organisme imitiez-vous ?",
      "Combien de personnes ont répondu ?",
      "Qu'avez-vous fait des données récupérées ?",
      "Quel montant avez-vous obtenu ?"
    ]
  },
  // ==================== ENVIRONNEMENT ====================
  "Abandon de déchets": {
    articles: ["L541-3 Code de l'environnement"],
    questions: [
      "Quels déchets avez-vous abandonnés ?",
      "Pourquoi les avez-vous déposés à cet endroit ?",
      "Depuis combien de temps sont-ils là ?",
      "Saviez-vous que c'était interdit ?",
      "Êtes-vous prêt à les enlever ?"
    ]
  },
  "Pollution des eaux": {
    articles: ["L216-6 Code de l'environnement"],
    questions: [
      "Quelle substance avez-vous déversée ?",
      "Dans quel cours d'eau ou plan d'eau ?",
      "Quelle quantité avez-vous rejetée ?",
      "Depuis combien de temps cela dure-t-il ?",
      "Étiez-vous conscient de la pollution causée ?"
    ]
  },
  "Destruction d'espèce protégée": {
    articles: ["L415-3 Code de l'environnement"],
    questions: [
      "Quelle espèce avez-vous détruite ?",
      "Comment avez-vous procédé ?",
      "Saviez-vous que cette espèce était protégée ?",
      "Pourquoi avez-vous fait cela ?",
      "Combien d'individus avez-vous détruits ?"
    ]
  },
  "Exploitation forestière illégale": {
    articles: ["L163-1 Code forestier"],
    questions: [
      "Combien d'arbres avez-vous coupés ?",
      "Sur quel terrain se trouvaient-ils ?",
      "Aviez-vous une autorisation ?",
      "Qu'avez-vous fait du bois ?",
      "Depuis combien de temps exercez-vous cette activité ?"
    ]
  },
  // ==================== AUTRES INFRACTIONS PÉNALES ====================
  "Dégradation de bien public": {
    articles: ["322-2 Code pénal"],
    questions: [
      "Pourquoi avez-vous dégradé ce bien public ?",
      "Étiez-vous seul ou en groupe ?",
      "Qu'avez-vous utilisé pour dégrader ?",
      "Regrettez-vous votre geste ?",
      "Êtes-vous prêt à participer à la réparation ?"
    ]
  },
  "Racolage": {
    articles: ["225-10-1 Code pénal"],
    questions: [
      "Depuis quand vous livrez-vous à cette activité ?",
      "Où exercez-vous habituellement ?",
      "Êtes-vous contraint(e) par quelqu'un ?",
      "Connaissez-vous d'autres personnes dans cette situation ?",
      "Souhaitez-vous de l'aide pour sortir de cette situation ?"
    ]
  },
  "Proxénétisme": {
    articles: ["225-5 Code pénal"],
    questions: [
      "Combien de personnes se prostituent pour vous ?",
      "Depuis combien de temps exercez-vous cette activité ?",
      "Quel pourcentage prélevez-vous ?",
      "Où hébergez-vous ces personnes ?",
      "Ces personnes sont-elles majeures ?",
      "Faites-vous partie d'un réseau ?"
    ]
  },
  "Traite des êtres humains": {
    articles: ["225-4-1 Code pénal"],
    questions: [
      "Combien de personnes avez-vous exploitées ?",
      "Comment les avez-vous recrutées ?",
      "Quel type d'exploitation pratiquiez-vous ?",
      "Faites-vous partie d'un réseau organisé ?",
      "Quel profit en tiriez-vous ?",
      "Depuis combien de temps exercez-vous cette activité ?"
    ]
  },
  "Association de malfaiteurs": {
    articles: ["450-1 Code pénal"],
    questions: [
      "Qui sont les membres de votre groupe ?",
      "Quel type d'infractions prépariez-vous ?",
      "Depuis combien de temps le groupe existe-t-il ?",
      "Quel est votre rôle dans l'organisation ?",
      "Combien d'infractions avez-vous commises ensemble ?"
    ]
  },
  "Participation à un attroupement": {
    articles: ["431-3 Code pénal"],
    questions: [
      "Où se déroulait l'attroupement ?",
      "Combien de personnes étaient présentes ?",
      "Quel était le but de ce rassemblement ?",
      "Avez-vous participé à des violences ?",
      "Pourquoi n'avez-vous pas obéi aux sommations ?"
    ]
  },
  "Entrave à la circulation": {
    articles: ["431-9 Code pénal"],
    questions: [
      "Pourquoi avez-vous bloqué la circulation ?",
      "Combien de temps le blocage a-t-il duré ?",
      "Étiez-vous seul ou en groupe ?",
      "Quel était votre revendication ?",
      "Étiez-vous conscient des conséquences ?"
    ]
  },
  "Refus de prélèvement biologique": {
    articles: ["706-56 Code de procédure pénale"],
    questions: [
      "Pourquoi avez-vous refusé le prélèvement ?",
      "Étiez-vous informé de vos obligations ?",
      "Étiez-vous conscient des conséquences de votre refus ?",
      "Avez-vous un motif médical pour refuser ?"
    ]
  },
  "Intrusion dans un établissement scolaire": {
    articles: ["431-24 Code pénal"],
    questions: [
      "Pourquoi êtes-vous entré dans cet établissement ?",
      "Aviez-vous une autorisation ?",
      "Combien de temps y êtes-vous resté ?",
      "Qu'y avez-vous fait ?",
      "Connaissiez-vous l'interdiction d'accès ?"
    ]
  },
  "Discrimination": {
    articles: ["225-1 Code pénal", "225-2 Code pénal"],
    questions: [
      "Quel acte discriminatoire avez-vous commis ?",
      "Pour quel motif avez-vous discriminé cette personne ?",
      "Dans quel contexte cela s'est-il produit ?",
      "Reconnaissez-vous avoir discriminé ?",
      "Avez-vous déjà commis des actes similaires ?"
    ]
  },
  "Provocation publique à la discrimination": {
    articles: ["24 Loi du 29 juillet 1881"],
    questions: [
      "Quels propos avez-vous tenus ?",
      "Sur quel support les avez-vous diffusés ?",
      "Qui était visé par vos propos ?",
      "Combien de personnes ont été touchées ?",
      "Regrettez-vous vos déclarations ?"
    ]
  },
  "Apologie du terrorisme": {
    articles: ["421-2-5 Code pénal"],
    questions: [
      "Quels propos avez-vous tenus ?",
      "Sur quel support avez-vous diffusé ces propos ?",
      "Combien de personnes ont eu accès à votre message ?",
      "Pourquoi avez-vous tenu ces propos ?",
      "Reconnaissez-vous le caractère apologétique ?"
    ]
  },
  "Détention non autorisée d'animaux dangereux": {
    articles: ["L211-14 Code rural"],
    questions: [
      "Quel animal détenez-vous ?",
      "Depuis combien de temps le possédez-vous ?",
      "Où l'avez-vous acquis ?",
      "Saviez-vous qu'une autorisation était nécessaire ?",
      "Comment le gardez-vous ?"
    ]
  },
  "Fraude fiscale": {
    articles: ["1741 Code général des impôts"],
    questions: [
      "Quels revenus n'avez-vous pas déclarés ?",
      "Quel montant représente la fraude ?",
      "Depuis combien d'années fraudez-vous ?",
      "Comment procédiez-vous pour dissimuler vos revenus ?",
      "Reconnaissez-vous avoir volontairement fraudé ?"
    ]
  },
  "Travail dissimulé par dissimulation d'activité": {
    articles: ["L8221-3 Code du travail"],
    questions: [
      "Quelle activité exercez-vous ?",
      "Depuis combien de temps exercez-vous sans déclaration ?",
      "Quel chiffre d'affaires générez-vous ?",
      "Pourquoi n'avez-vous pas déclaré votre activité ?",
      "Payez-vous des charges sociales ?"
    ]
  },
  "Exercice illégal de la médecine": {
    articles: ["L4161-1 Code de la santé publique"],
    questions: [
      "Quels actes médicaux avez-vous pratiqués ?",
      "Depuis combien de temps exercez-vous ?",
      "Possédez-vous un diplôme de médecine ?",
      "Combien de patients avez-vous soignés ?",
      "Pourquoi exercez-vous sans autorisation ?"
    ]
  },
  "Non-respect d'une ordonnance de protection": {
    articles: ["227-4-2 Code pénal"],
    questions: [
      "Étiez-vous au courant de l'ordonnance de protection ?",
      "Pourquoi avez-vous contacté la personne protégée ?",
      "Combien de fois avez-vous violé l'ordonnance ?",
      "Comment avez-vous pris contact ?",
      "Reconnaissez-vous avoir enfreint l'ordonnance ?"
    ]
  },
  // ==================== INFRACTIONS CONTRE LA JUSTICE ====================
  "Faux témoignage": {
    articles: ["434-13 Code pénal"],
    questions: [
      "Pourquoi avez-vous menti sous serment ?",
      "Dans quelle procédure cela s'est-il produit ?",
      "Qui cherchiez-vous à protéger ou à accuser ?",
      "Étiez-vous conscient des sanctions encourues ?",
      "Reconnaissez-vous avoir volontairement menti ?"
    ]
  },
  "Subornation de témoin": {
    articles: ["434-15 Code pénal"],
    questions: [
      "Avez-vous tenté d'influencer un témoin ?",
      "Par quels moyens (menaces, argent, pression) ?",
      "Pourquoi avez-vous agi ainsi ?",
      "Dans quelle affaire ?",
      "Reconnaissez-vous les faits ?"
    ]
  },
  "Entrave à l'exercice de la justice": {
    articles: ["434-4 Code pénal"],
    questions: [
      "Comment avez-vous entravé l'enquête ?",
      "Pourquoi avez-vous agi de cette manière ?",
      "Avez-vous détruit ou dissimulé des preuves ?",
      "Qui cherchiez-vous à protéger ?",
      "Reconnaissez-vous les faits ?"
    ]
  },
  "Évasion": {
    articles: ["434-27 Code pénal"],
    questions: [
      "Comment avez-vous tenté de vous évader ?",
      "Étiez-vous aidé par quelqu'un ?",
      "Depuis quand prépariez-vous cette évasion ?",
      "Reconnaissez-vous les faits ?"
    ]
  },
  "Aide à l'évasion": {
    articles: ["434-29 Code pénal"],
    questions: [
      "Qui avez-vous aidé à s'évader ?",
      "Comment avez-vous procédé ?",
      "Pourquoi l'avez-vous aidé ?",
      "Étiez-vous conscient des sanctions encourues ?"
    ]
  },

  // ==================== ATTEINTES À LA VIE ====================
  "Tentative d'homicide volontaire": {
    articles: ["221-1 Code pénal", "121-4 Code pénal", "121-5 Code pénal"],
    questions: [
      "Aviez-vous l'intention de donner la mort ?",
      "Qu'est-ce qui a empêché la mort de la victime ?",
      "Quelle arme ou quel moyen avez-vous utilisé ?",
      "Pourquoi vous en êtes-vous pris à cette personne ?",
      "Reconnaissez-vous la gravité de vos actes ?"
    ]
  },
  "Homicide volontaire": {
    articles: ["221-1 Code pénal"],
    questions: [
      "Reconnaissez-vous avoir volontairement donné la mort ?",
      "Pourquoi avez-vous agi ainsi ?",
      "Comment les faits se sont-ils déroulés ?",
      "Aviez-vous prémédité votre acte ?",
      "Connaissiez-vous la victime ?"
    ]
  },
  "Assassinat": {
    articles: ["221-3 Code pénal"],
    questions: [
      "Aviez-vous prémédité les faits ?",
      "Depuis combien de temps prépariez-vous cet acte ?",
      "Pourquoi la victime était-elle visée ?",
      "Comment avez-vous procédé ?",
      "Reconnaissez-vous la préméditation ?"
    ]
  },
  "Empoisonnement": {
    articles: ["221-5 Code pénal"],
    questions: [
      "Quelle substance avez-vous utilisée ?",
      "Comment l'avez-vous administrée ?",
      "Où vous êtes-vous procuré cette substance ?",
      "Aviez-vous l'intention de tuer ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  // ==================== ENLÈVEMENT / SÉQUESTRATION ====================
  "Enlèvement et séquestration": {
    articles: ["224-1 Code pénal"],
    questions: [
      "Pourquoi avez-vous privé la victime de liberté ?",
      "Où l'avez-vous retenue ?",
      "Pendant combien de temps ?",
      "Étiez-vous seul ou accompagné ?",
      "Qu'exigiez-vous pour sa libération ?"
    ]
  },
  "Enlèvement de mineur": {
    articles: ["227-5 Code pénal"],
    questions: [
      "Quel âge avait le mineur ?",
      "Aviez-vous l'autorité parentale ?",
      "Pourquoi avez-vous emmené l'enfant ?",
      "Où l'avez-vous conduit ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  // ==================== INFRACTIONS FINANCIÈRES COMPLÉMENTAIRES ====================
  "Abus de biens sociaux": {
    articles: ["241-3 Code de commerce"],
    questions: [
      "Quels biens ou fonds avez-vous détournés ?",
      "Dans quel intérêt personnel ?",
      "Depuis combien de temps cela durait-il ?",
      "Quel montant est concerné ?",
      "Reconnaissez-vous les faits ?"
    ]
  },
  "Recel": {
    articles: ["321-1 Code pénal"],
    questions: [
      "Saviez-vous que le bien provenait d'une infraction ?",
      "De qui l'avez-vous reçu ?",
      "Qu'en avez-vous fait ?",
      "Combien l'avez-vous payé ?",
      "Avez-vous déjà commis des faits similaires ?"
    ]
  },
  "Blanchiment aggravé": {
    articles: ["324-1 Code pénal"],
    questions: [
      "D'où provenaient les fonds blanchis ?",
      "Quels montages avez-vous utilisés ?",
      "Quel montant total est concerné ?",
      "Agissiez-vous seul ou en réseau ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  // ==================== INFRACTIONS CONTRE LES PERSONNES DÉPOSITAIRES DE L’AUTORITÉ PUBLIQUE ====================

  "Violences sur personne dépositaire de l'autorité publique sans ITT": {
    articles: ["222-14-5 Code pénal"],
    questions: [
      "Pourquoi avez-vous exercé des violences sur cet agent ?",
      "Était-il en service au moment des faits ?",
      "Reconnaissez-vous avoir porté des coups ?",
      "Aviez-vous consommé de l'alcool ou des stupéfiants ?",
      "Étiez-vous conscient de sa qualité d'agent public ?"
    ]
  },

  "Violences sur personne dépositaire de l'autorité publique avec ITT": {
    articles: ["222-14-5 Code pénal"],
    questions: [
      "Pourquoi avez-vous agressé cet agent ?",
      "Quel type de blessures avez-vous causées ?",
      "Était-il en service ?",
      "Reconnaissez-vous la gravité de vos actes ?",
      "Regrettez-vous votre comportement ?"
    ]
  },

  "Violences sur PDAP avec arme": {
    articles: ["222-14-5 Code pénal", "222-13 Code pénal"],
    questions: [
      "Quelle arme avez-vous utilisée ?",
      "Pourquoi étiez-vous armé ?",
      "Aviez-vous l'intention de blesser l'agent ?",
      "Était-il identifiable comme agent public ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Menaces de mort sur personne dépositaire de l'autorité publique": {
    articles: ["222-17 Code pénal", "222-18 Code pénal"],
    questions: [
      "Quelles menaces de mort avez-vous proférées ?",
      "Pourquoi avez-vous menacé cet agent ?",
      "Était-il en service ?",
      "Aviez-vous l'intention de passer à l'acte ?",
      "Reconnaissez-vous la gravité de vos propos ?"
    ]
  },

  "Menaces sur personne dépositaire de l'autorité publique": {
    articles: ["222-16 Code pénal"],
    questions: [
      "Quelles menaces avez-vous formulées ?",
      "Pourquoi vous êtes-vous adressé ainsi à l'agent ?",
      "Était-il identifiable comme PDAP ?",
      "Reconnaissez-vous vos paroles ?",
      "Regrettez-vous vos propos ?"
    ]
  },

  "Outrage à personne dépositaire de l'autorité publique aggravé": {
    articles: ["433-5 Code pénal"],
    questions: [
      "Quelles insultes ou gestes avez-vous commis ?",
      "À quel moment des faits ?",
      "Était-il en service ?",
      "Pourquoi avez-vous tenu ces propos ?",
      "Reconnaissez-vous l'outrage ?"
    ]
  },

  "Outrage à PDAP en réunion": {
    articles: ["433-5 Code pénal"],
    questions: [
      "Qui était avec vous lors des faits ?",
      "Quels propos ont été tenus collectivement ?",
      "Pourquoi vous êtes-vous comporté ainsi ?",
      "Était-ce dirigé contre un agent identifié ?"
    ]
  },

  "Rébellion simple": {
    articles: ["433-6 Code pénal"],
    questions: [
      "Pourquoi avez-vous refusé d'obtempérer ?",
      "Avez-vous résisté physiquement ?",
      "Était-ce lors d'une interpellation ?",
      "Reconnaissez-vous votre opposition ?"
    ]
  },

  "Rébellion aggravée": {
    articles: ["433-7 Code pénal"],
    questions: [
      "Avez-vous exercé des violences lors de la rébellion ?",
      "Étiez-vous accompagné ?",
      "Avez-vous blessé un agent ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Rébellion en réunion": {
    articles: ["433-7 Code pénal"],
    questions: [
      "Qui participait à la rébellion ?",
      "Comment vous êtes-vous opposé aux forces de l'ordre ?",
      "Pourquoi avoir agi en groupe ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Menaces ou violences pour contraindre un agent public": {
    articles: ["433-3 Code pénal"],
    questions: [
      "Quel comportement cherchiez-vous à imposer à l'agent ?",
      "Quelles menaces ou violences avez-vous exercées ?",
      "Pourquoi vouliez-vous le contraindre ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Entrave à l'exercice des fonctions d'un agent public": {
    articles: ["433-5-1 Code pénal"],
    questions: [
      "Comment avez-vous empêché l'agent d'exercer sa mission ?",
      "Pourquoi avez-vous agi ainsi ?",
      "Était-ce volontaire ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Usurpation de fonction de personne dépositaire de l'autorité publique": {
    articles: ["433-12 Code pénal"],
    questions: [
      "Quelle fonction avez-vous usurpée ?",
      "Pourquoi vous êtes-vous fait passer pour un agent public ?",
      "Dans quel but ?",
      "Combien de fois l'avez-vous fait ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Usurpation de signes réservés à l'autorité publique": {
    articles: ["433-14 Code pénal"],
    questions: [
      "Quels signes ou uniformes avez-vous utilisés ?",
      "Pourquoi les portiez-vous ?",
      "Où les avez-vous obtenus ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Refus d'obtempérer aggravé par mise en danger d'un agent": {
    articles: ["L233-1 Code de la route"],
    questions: [
      "Pourquoi avez-vous refusé d'obtempérer ?",
      "Avez-vous mis en danger les agents ?",
      "Avez-vous accéléré volontairement ?",
      "Reconnaissez-vous la gravité des faits ?"
    ]
  },

  "Menaces ou violences contre un élu": {
    articles: ["222-14-5 Code pénal", "433-3 Code pénal"],
    questions: [
      "Pourquoi vous en êtes-vous pris à cet élu ?",
      "Était-il identifiable comme tel ?",
      "Quelles menaces ou violences avez-vous exercées ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Pressions sur magistrat ou juré": {
    articles: ["434-8 Code pénal"],
    questions: [
      "Quelles pressions avez-vous exercées ?",
      "Sur quel magistrat ou juré ?",
      "Pourquoi avez-vous agi ainsi ?",
      "Reconnaissez-vous les faits ?"
    ]
  },

  "Menaces ou actes d'intimidation contre un magistrat": {
    articles: ["434-8-1 Code pénal"],
    questions: [
      "Quels actes d'intimidation avez-vous commis ?",
      "Pourquoi ce magistrat était-il visé ?",
      "Aviez-vous un objectif précis ?",
      "Reconnaissez-vous les faits ?"
    ]
  },


  // ==================== INFRACTIONS DANGEREUSES ====================
  "Mise en danger par violation manifestement délibérée": {
    articles: ["223-1 Code pénal"],
    questions: [
      "Quelle obligation de sécurité avez-vous violée ?",
      "Pourquoi avez-vous pris ce risque ?",
      "D'autres personnes étaient-elles exposées ?",
      "Étiez-vous conscient du danger ?"
    ]
  },
  "Fabrication ou détention d'engin explosif": {
    articles: ["322-11-1 Code pénal"],
    questions: [
      "Quel type d'engin avez-vous fabriqué ou détenu ?",
      "Pourquoi déteniez-vous cet engin ?",
      "Où l'avez-vous fabriqué ou stocké ?",
      "Étiez-vous conscient du danger ?"
    ]
  }
};


const questionsObligatoires = [
  "Où habitez-vous ?",
  "Combien possédez-vous de logement ?",
  "Quel est votre numéro de téléphone ?",
  "Combien possédez-vous de voiture ?",
  "Quelle somme possédez-vous sur votre compte en banque ?",
  "Quel est votre emploi ou votre situation professionnelle ?",
  "Pourquoi avez-vous fait cela ?"
];

const droitsGAV = [
  "Le droit de boire et de manger",
  "Le droit de faire appel à un proche ou à son employeur (C'est un gendarme qui passe l'appel. Uniquement une personne avec laquelle il vit habituellement, son père, sa mère, un de ses grands-parents, un de ses enfants, un frère ou une sœur)",
  "Le droit de voir un médecin",
  "Le droit de faire appel à un avocat",
  "Le droit à un interprète si il ne parle pas ou ne comprends pas le français",
  "Le droit, après avoir décliné son identité, de répondre aux questions qui lui seront posées, de faire des déclarations spontanées ou de se taire"
];


export default function GenerateurPVI() {
  const [activeTab, setActiveTab] = useState('pvi');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    dateNaissance: '',
    lieuNaissance: '',
    adresse: '',
    telephone: '',
    heureControle: '',
    heureInterpellation: '',
    infractions: [],
    palpation: '',
    fouille: '',
    lieu: '',
    circonstances: '',
    agentQualite: '',
    agentNom: '',
    agentPrenom: ''
  });

  const [reponses, setReponses] = useState({});
  const [customQuestions, setCustomQuestions] = useState([{ question: '', reponse: '' }]);
  const [droitsChoisis, setDroitsChoisis] = useState([]);
  const [disabledQuestions, setDisabledQuestions] = useState(new Set());


  const filteredInfractions = Object.keys(infractions).filter(inf =>
    inf.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInfraction = (infraction) => {
    setFormData(prev => {
      const infractions = prev.infractions.includes(infraction)
        ? prev.infractions.filter(i => i !== infraction)
        : [...prev.infractions, infraction];
      return { ...prev, infractions };
    });
  };

  const toggleDroit = (droit) => {
    setDroitsChoisis(prev =>
      prev.includes(droit)
        ? prev.filter(d => d !== droit)
        : [...prev, droit]
    );
  };

  const handleReponseChange = (question, value) => {
    setReponses(prev => ({ ...prev, [question]: value }));
  };

  const addCustomQuestion = () => {
    setCustomQuestions([...customQuestions, { question: '', reponse: '' }]);
  };

  const updateCustomQuestion = (index, field, value) => {
    const updated = [...customQuestions];
    updated[index][field] = value;
    setCustomQuestions(updated);
  };

  const removeCustomQuestion = (index) => {
    setCustomQuestions(customQuestions.filter((_, i) => i !== index));
  };

  const toggleQuestionDisabled = (question) => {
    setDisabledQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(question)) {
        newSet.delete(question);
      } else {
        newSet.add(question);
      }
      return newSet;
    });
  };

  const getAllQuestions = () => {
    const questions = [...questionsObligatoires];
    formData.infractions.forEach(inf => {
      if (infractions[inf]) {
        questions.push(...infractions[inf].questions);
      }
    });
    customQuestions.forEach(cq => {
      if (cq.question.trim()) {
        questions.push(cq.question);
      }
    });
    return questions;
  };

  const generatePVI = () => {
    const { nom, prenom, heureControle, heureInterpellation, palpation, fouille, lieu, circonstances } = formData;

    let document = `PROCÈS-VERBAL D'INTERPELLATION\n\n`;
    document += `Le ${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}\n\n`;
    document += `Lieu : ${lieu || '[À COMPLÉTER]'}\n\n`;
    document += `CIRCONSTANCES :\n${circonstances || '[À COMPLÉTER]'}\n\n`;

    document += `Vu l'article 78-2 du Code de Procédure Pénale, nous réalisons un contrôle d'identité du mis en cause à ${heureControle || 'XXhXX'}.\n\n`;

    document += `Vu l'article 803 du Code de Procédure Pénale, nous procédons à l'interpellation de cette personne à ${heureInterpellation || 'XXhXX'}. En conséquence, ce dernier est soumis à la mise en place des objets de sûreté et est privé de ses libertés.\n\n`;

    document += `Vu l'article R. 434-16 du Code de Sécurité Intérieur, nous avons effectué une palpation de sécurité afin de retirer tout objet dangereux.\n\n`;
    document += palpation ? `Il a été retrouvé sur sa personne : ${palpation}\n\n` : `Il n'a été retrouvé aucun objet illicite.\n\n`;

    document += `Vu l'article 63-7 du Code de Procédure Pénale, nous avons effectué une fouille intégrale de l'individu.\n\n`;
    document += fouille ? `Il a été retrouvé sur sa personne : ${fouille}\n\n` : `Il n'a été retrouvé aucun objet illicite.\n\n`;

    document += `Vu l'article 73 du Code de Procédure Pénale, conduisons sans délai le nommé ${nom || '[NOM]'} ${prenom || '[Prénom]'} devant l'officier de police judiciaire territorialement compétent.\n\n`;

    formData.infractions.forEach(inf => {
      document += `• ${inf}\n`;
      if (infractions[inf]) {
        infractions[inf].articles.forEach(art => {
          document += `  Articles : ${art}\n`;
        });
      }
      document += `\n`;
    });

    // Droits de la garde à vue
    if (droitsChoisis.length > 0) {
      document += `Conformément à l'article 63-1 du Code de procédure pénale, la lecture des droits a été faite dans le cadre de la procédure de la privation de liberté à l'encontre de ${nom || '[NOM]'} ${prenom || '[Prénom]'}, celui-ci a souhaité faire valoir les droits suivants :\n\n`;
      droitsChoisis.forEach(droit => {
        document += `- ${droit}\n`;
      });
    } else {
      document += `Conformément à l'article 63-1 du Code de procédure pénale, la lecture des droits a été faite dans le cadre de la procédure de la privation de liberté à l'encontre de ${nom || '[NOM]'} ${prenom || '[Prénom]'}, celui-ci a souhaité faire valoir d'aucun de ces droits.`;
    }

    return document;
  };

  const generatePVA = () => {
    const { nom, prenom, agentQualite, agentNom, agentPrenom } = formData;

    let document = `PROCÈS-VERBAL D'AUDITION\n\n`;

    // En-tête avec l'identité de l'agent
    if (agentQualite || agentNom || agentPrenom) {
      document += `Nous, soussignés, `;
      if (agentNom || agentPrenom) {
        document += `${agentPrenom || '[Prénom]'} ${agentNom || '[NOM]'}`;
      }
      if (agentQualite) {
        document += `, ${agentQualite}`;
      }
      document += `,\n`;
    } else {
      document += `Nous, soussignés,\n`;
    }

    document += `certifions avoir entendu la personne dont l'identité suit :\n\n`;
    document += `Nom : ${nom || '[À COMPLÉTER]'}\n`;
    document += `Prénom : ${prenom || '[À COMPLÉTER]'}\n\n`;
    document += `${'='.repeat(80)}\n`;
    document += `----------Début de l'Audition----------\n`;
    document += `${'='.repeat(80)}\n\n`;

    // Questions obligatoires
    document += `QUESTIONS PATRIMONIALES OBLIGATOIRES :\n\n`;
    questionsObligatoires.forEach((q) => {
      if (!disabledQuestions.has(q)) {
        document += `Q : ${q}\n`;
        document += `R : ${reponses[q] || '[RÉPONSE À COMPLÉTER]'}\n\n`;
      }
    });

    // Questions spécifiques aux infractions
    const questionsInfractions = [];
    formData.infractions.forEach(inf => {
      if (infractions[inf]) {
        questionsInfractions.push(...infractions[inf].questions);
      }
    });

    const activeQuestionsInfractions = questionsInfractions.filter(q => !disabledQuestions.has(q));
    if (activeQuestionsInfractions.length > 0) {
      document += `${'='.repeat(80)}\n\n`;
      document += `QUESTIONS RELATIVES AUX FAITS :\n\n`;
      activeQuestionsInfractions.forEach((q) => {
        document += `Q : ${q}\n`;
        document += `R : ${reponses[q] || '[RÉPONSE À COMPLÉTER]'}\n\n`;
      });
    }

    // Questions personnalisées
    const validCustomQuestions = customQuestions.filter(cq => cq.question.trim());
    if (validCustomQuestions.length > 0) {
      document += `${'='.repeat(80)}\n\n`;
      document += `QUESTIONS COMPLÉMENTAIRES :\n\n`;
      validCustomQuestions.forEach((cq) => {
        document += `Q : ${cq.question}\n`;
        document += `R : ${cq.reponse || '[RÉPONSE À COMPLÉTER]'}\n\n`;
      });
    }

    document += `${'='.repeat(80)}\n`;
    document += `----------Fin de l'Audition----------\n`;
    document += `${'='.repeat(80)}\n\n`;
    document += `L'auditionné a relu ses déclarations, a persisté et signé.\n\n`;
    document += `Fait à [LIEU], le ${new Date().toLocaleDateString('fr-FR')}\n\n`;
    document += `Signature de l'auditionné :\n\n\n`;
    document += `Signature de l'agent :\n\n\n`;

    return document;
  };

  const downloadDocument = (type) => {
    const content = type === 'pvi' ? generatePVI() : generatePVA();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type.toUpperCase()}_${formData.nom || 'document'}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">Générateur PVI / PVA</h1>
          </div>
          <p className="text-gray-600">Outil d'aide à la rédaction des procès-verbaux - {Object.keys(infractions).length} infractions disponibles</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-xl mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('pvi')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${activeTab === 'pvi'
                ? 'bg-blue-600 text-white border-b-4 border-blue-800'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              PVI - Interpellation
            </button>
            <button
              onClick={() => setActiveTab('pva')}
              className={`flex-1 px-6 py-4 font-semibold transition-colors ${activeTab === 'pva'
                ? 'bg-blue-600 text-white border-b-4 border-blue-800'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
            >
              PVA - Audition
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulaire */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Informations de la personne
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                    <input
                      type="text"
                      value={formData.nom}
                      onChange={(e) => handleInputChange('nom', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="NOM"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                    <input
                      type="text"
                      value={formData.prenom}
                      onChange={(e) => handleInputChange('prenom', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Prénom"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
                    <input
                      type="date"
                      value={formData.dateNaissance}
                      onChange={(e) => handleInputChange('dateNaissance', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de naissance</label>
                    <input
                      type="text"
                      value={formData.lieuNaissance}
                      onChange={(e) => handleInputChange('lieuNaissance', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Ville"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                  <input
                    type="text"
                    value={formData.adresse}
                    onChange={(e) => handleInputChange('adresse', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Adresse complète"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input
                    type="tel"
                    value={formData.telephone}
                    onChange={(e) => handleInputChange('telephone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="06 12 34 56 78"
                  />
                </div>

                {activeTab === 'pva' && (
                  <>
                    <h3 className="text-lg font-bold text-gray-800 mt-6 mb-3 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Identité de l'agent
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'agent</label>
                        <input
                          type="text"
                          value={formData.agentNom}
                          onChange={(e) => handleInputChange('agentNom', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="DUPONT"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Prénom de l'agent</label>
                        <input
                          type="text"
                          value={formData.agentPrenom}
                          onChange={(e) => handleInputChange('agentPrenom', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Jean"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Qualité</label>
                      <select
                        value={formData.agentQualite}
                        onChange={(e) => handleInputChange('agentQualite', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Sélectionner une qualité...</option>
                        <option value="Officier de Police Judiciaire">Officier de Police Judiciaire</option>
                        <option value="Agent de Police Judiciaire">Agent de Police Judiciaire</option>
                        <option value="Officier de Police Judiciaire Adjoint">Agent de Police Judiciaire Adjoint</option>
                      </select>
                    </div>
                  </>
                )}

                {activeTab === 'pvi' && (
                  <>
                    <h3 className="text-lg font-bold text-gray-800 mt-6 mb-3 flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Horaires et lieux
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Heure contrôle</label>
                        <input
                          type="time"
                          value={formData.heureControle}
                          onChange={(e) => handleInputChange('heureControle', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Heure interpellation</label>
                        <input
                          type="time"
                          value={formData.heureInterpellation}
                          onChange={(e) => handleInputChange('heureInterpellation', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lieu de l'intervention</label>
                      <input
                        type="text"
                        value={formData.lieu}
                        onChange={(e) => handleInputChange('lieu', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Commune, lieu-dit, etc."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Circonstances</label>
                      <textarea
                        value={formData.circonstances}
                        onChange={(e) => handleInputChange('circonstances', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="4"
                        placeholder="Décrire les circonstances de l'intervention..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Palpation de sécurité</label>
                      <input
                        type="text"
                        value={formData.palpation}
                        onChange={(e) => handleInputChange('palpation', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Objets trouvés (laisser vide si rien)"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fouille intégrale</label>
                      <input
                        type="text"
                        value={formData.fouille}
                        onChange={(e) => handleInputChange('fouille', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Objets trouvés (laisser vide si rien)"
                      />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mt-6 mb-3">Droits de la garde à vue</h3>
                      <p className="text-sm text-gray-600 mb-3">Sélectionnez les droits que l'individu souhaite exercer (laisser vide si aucun)</p>
                      <div className="space-y-2">
                        {droitsGAV.map((droit, index) => (
                          <label key={index} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                            <input
                              type="checkbox"
                              checked={droitsChoisis.includes(droit)}
                              onChange={() => toggleDroit(droit)}
                              className="w-5 h-5 mt-0.5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{droit}</span>
                          </label>
                        ))}
                      </div>
                      {droitsChoisis.length > 0 && (
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm font-semibold text-blue-800">
                            ✓ {droitsChoisis.length} droit{droitsChoisis.length > 1 ? 's' : ''} sélectionné{droitsChoisis.length > 1 ? 's' : ''}
                          </p>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {activeTab === 'pva' && formData.infractions.length > 0 && (
              <div className="bg-white rounded-lg shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Réponses de l'auditionné</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">Questions obligatoires</h3>
                    {questionsObligatoires.map((q, i) => (
                      <div key={i} className={`mb-4 p-3 rounded-lg border ${disabledQuestions.has(q) ? 'bg-gray-100 border-gray-300 opacity-60' : 'bg-white border-gray-200'}`}>
                        <div className="flex items-start justify-between mb-1">
                          <label className={`block text-sm font-medium ${disabledQuestions.has(q) ? 'text-gray-500 line-through' : 'text-gray-700'}`}>Q : {q}</label>
                          <button
                            onClick={() => toggleQuestionDisabled(q)}
                            className={`px-2 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${disabledQuestions.has(q)
                              ? 'bg-green-500 text-white hover:bg-green-600'
                              : 'bg-red-500 text-white hover:bg-red-600'
                              }`}
                            title={disabledQuestions.has(q) ? 'Réactiver cette question' : 'Désactiver cette question'}
                          >
                            {disabledQuestions.has(q) ? (
                              <>
                                <Plus className="w-3 h-3" />
                                Réactiver
                              </>
                            ) : (
                              <>
                                <Trash2 className="w-3 h-3" />
                                Retirer
                              </>
                            )}
                          </button>
                        </div>
                        {!disabledQuestions.has(q) && (
                          <textarea
                            value={reponses[q] || ''}
                            onChange={(e) => handleReponseChange(q, e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            rows="2"
                            placeholder="Réponse de l'individu..."
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">Questions sur les faits</h3>
                    {formData.infractions.map(inf => (
                      infractions[inf] && (
                        <div key={inf} className="mb-4">
                          <p className="text-xs font-bold text-blue-600 mb-2">{inf}</p>
                          {infractions[inf].questions.map((q, i) => (
                            <div key={i} className={`mb-4 p-3 rounded-lg border ${disabledQuestions.has(q) ? 'bg-gray-100 border-gray-300 opacity-60' : 'bg-white border-gray-200'}`}>
                              <div className="flex items-start justify-between mb-1">
                                <label className={`block text-sm font-medium ${disabledQuestions.has(q) ? 'text-gray-500 line-through' : 'text-gray-700'}`}>Q : {q}</label>
                                <button
                                  onClick={() => toggleQuestionDisabled(q)}
                                  className={`px-2 py-1 text-xs rounded-md transition-colors flex items-center gap-1 ${disabledQuestions.has(q)
                                    ? 'bg-green-500 text-white hover:bg-green-600'
                                    : 'bg-red-500 text-white hover:bg-red-600'
                                    }`}
                                  title={disabledQuestions.has(q) ? 'Réactiver cette question' : 'Désactiver cette question'}
                                >
                                  {disabledQuestions.has(q) ? (
                                    <>
                                      <Plus className="w-3 h-3" />
                                      Réactiver
                                    </>
                                  ) : (
                                    <>
                                      <Trash2 className="w-3 h-3" />
                                      Retirer
                                    </>
                                  )}
                                </button>
                              </div>
                              {!disabledQuestions.has(q) && (
                                <textarea
                                  value={reponses[q] || ''}
                                  onChange={(e) => handleReponseChange(q, e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                  rows="2"
                                  placeholder="Réponse de l'individu..."
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )
                    ))}
                  </div>

                  {customQuestions.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">Questions personnalisées</h3>
                      {customQuestions.map((cq, i) => (
                        <div key={i} className="mb-4 p-3 bg-gray-50 rounded-lg">
                          <div className="mb-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Question {i + 1}</label>
                            <input
                              type="text"
                              value={cq.question}
                              onChange={(e) => updateCustomQuestion(i, 'question', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                              placeholder="Votre question..."
                            />
                          </div>
                          <div className="mb-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Réponse</label>
                            <textarea
                              value={cq.reponse}
                              onChange={(e) => updateCustomQuestion(i, 'reponse', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                              rows="2"
                              placeholder="Réponse de l'individu..."
                            />
                          </div>
                          <button
                            onClick={() => removeCustomQuestion(i)}
                            className="px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition-colors flex items-center gap-1"
                          >
                            <Trash2 className="w-4 h-4" />
                            Supprimer
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={addCustomQuestion}
                    className="w-full px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    Ajouter une question personnalisée
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Infractions */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Faits reprochés ({formData.infractions.length} sélectionné{formData.infractions.length > 1 ? 's' : ''})
            </h2>

            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Rechercher une infraction..."
                />
              </div>
            </div>

            <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
              {filteredInfractions.map((inf) => (
                <label key={inf} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.infractions.includes(inf)}
                    onChange={() => toggleInfraction(inf)}
                    className="w-5 h-5 mt-0.5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <span className="font-medium text-gray-800 text-sm">{inf}</span>
                    <div className="text-xs text-gray-500 mt-1">
                      {infractions[inf].articles.join(', ')}
                    </div>
                    {formData.infractions.includes(inf) && (
                      <div className="text-xs text-blue-600 mt-2">
                        ✓ {infractions[inf].questions.length} question{infractions[inf].questions.length > 1 ? 's' : ''} suggérée{infractions[inf].questions.length > 1 ? 's' : ''}
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {formData.infractions.length > 0 && activeTab === 'pva' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-blue-800 mb-2">📋 Récapitulatif des questions</p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• {questionsObligatoires.length} questions obligatoires</li>
                  {formData.infractions.map(inf => (
                    infractions[inf] && (
                      <li key={inf}>• {infractions[inf].questions.length} questions pour "{inf}"</li>
                    )
                  ))}
                  {customQuestions.filter(cq => cq.question.trim()).length > 0 && (
                    <li>• {customQuestions.filter(cq => cq.question.trim()).length} question{customQuestions.filter(cq => cq.question.trim()).length > 1 ? 's' : ''} personnalisée{customQuestions.filter(cq => cq.question.trim()).length > 1 ? 's' : ''}</li>
                  )}
                </ul>
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={() => downloadDocument(activeTab)}
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Télécharger le {activeTab.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}