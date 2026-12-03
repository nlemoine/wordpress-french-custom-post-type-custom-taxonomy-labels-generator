const TaxonomyLabels = {
  name: {
    label: "%1$s",
    plural: true,
    fn: "_x",
    context: "taxonomy general name",
  },
  singular_name: {
    label: "%1$s",
    fn: "_x",
    context: "taxonomy singular name",
  },
  menu_name: {
    label: "%1$s",
    plural: true,
  },
  search_items: {
    label: "Rechercher des %1$s",
    plural: true,
  },
  popular_items: {
    label: "%1$s populaires",
    plural: true,
  },
  all_items: {
    label: {
      f: "Toutes les %1$s",
      m: "Tous les %1$s",
    },
    plural: true,
  },
  parent_item: {
    label: {
      f: "%1$s parente",
      m: "%1$s parent",
    },
  },
  parent_item_colon: {
    label: {
      f: "%1$s parente :",
      m: "%1$s parent :",
    },
  },
  name_field_description: {
    label: "Le nom est la façon dont il apparaît sur votre site.",
  },
  slug_field_description: {
    label: "Le « slug » est la version du nom normalisée pour les URL. Il ne contient généralement que des lettres, des chiffres et des traits d’union.",
  },
  parent_field_description: {
    label: "Assignez un terme parent pour créer une hiérarchie. Le terme Jazz, par exemple, serait le parent de Bebop et Big Band.",
  },
  desc_field_description: {
    label: "La description n’est pas visible par défaut ; cependant, certains thèmes peuvent l’afficher.",
  },
  edit_item: {
    label: {
      f: "Modifier la %1$s",
      m: "Modifier le %1$s",
    },
    elision: {
      search: {
        f: "la ",
        m: "le ",
      },
      replace: "l’",
    },
  },
  view_item: {
    label: {
      f: "Voir la %1$s",
      m: "Voir le %1$s",
    },
    elision: {
      search: {
        f: "la ",
        m: "le ",
      },
      replace: "l’",
    },
  },
  update_item: {
    label: {
      f: "Mettre à jour la %1$s",
      m: "Mettre à jour le %1$s",
    },
    elision: {
      search: {
        f: "la ",
        m: "le ",
      },
      replace: "l’",
    },
  },
  add_new_item: {
    label: {
      f: "Ajouter une %1$s",
      m: "Ajouter un %1$s",
    },
  },
  new_item_name: {
    label: {
      f: "Nom de la nouvelle %1$s",
      m: "Nom du nouveau %1$s",
    },
    elision: {
      search: {
        f: "nouvelle",
        m: "nouveau",
      },
      replace: "nouvel",
    },
  },
  separate_items_with_commas: {
    label: "Séparer les %1$s avec des virgules",
    plural: true,
  },
  add_or_remove_items: {
    label: "Ajouter ou supprimer des %1$s",
    plural: true,
  },
  choose_from_most_used: {
    label: {
      f: "Choisir parmi les %1$s les plus utilisées",
      m: "Choisir parmi les %1$s les plus utilisés",
    },
    plural: true,
  },
  not_found: {
    label: {
      f: "Aucune %1$s trouvée",
      m: "Aucun %1$s trouvé",
    },
  },
  no_terms: {
    label: {
      f: "Aucune %1$s",
      m: "Aucun %1$s",
    },
  },
  filter_by_item: {
    label: "Filtrer par %1$s",
  },
  items_list_navigation: {
    label: "Navigation de la liste des %1$s",
    plural: true,
  },
  items_list: {
    label: "Liste des %1$s",
    plural: true,
  },
  most_used: {
    label: {
      f: "Plus utilisées",
      m: "Plus utilisés",
    },
    fn: "_x",
    plural: true,
    context: "most used",
  },
  back_to_items: {
    label: "&larr; Aller aux %1$s",
    plural: true,
  },
  item_link: {
    label: "Lien de %1$s",
    elision: {
      search: "de ",
      replace: "d’",
    },
    fn: "_x",
    context: "navigation link block title",
  },
  item_link_description: {
    label: {
      f: "Un lien vers une %1$s",
      m: "Un lien vers un %1$s",
    },
    fn: "_x",
    context: "navigation link block description",
  },
  template_name: {
    label: "Archives de %1$s",
    elision: {
      search: "de ",
      replace: "d’",
    },
    fn: "_x",
    context: "taxonomy template name",
  },
};

export default TaxonomyLabels;
