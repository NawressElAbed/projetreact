import {
    UilEstate,
    UilClipboardAlt,
    UilUsersAlt,
    UilPackage,
    UilChart,
    UilSignOutAlt,
    UilUsdSquare
} from "@iconscout/react-unicons";
import { UilHospital } from '@iconscout/react-unicons';
import { UilUserMd } from '@iconscout/react-unicons';
import { UilUser } from '@iconscout/react-unicons';
import { UilClipboardNotes } from '@iconscout/react-unicons';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.jpg';
import img4 from '../assets/img4.jpg';
export const SidebarData = [
    {
        icon: UilEstate,
        heading: "Dashboard",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion du clinique",
    },
    {
        icon: UilClipboardAlt,
        heading: "Configuration des services",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion de staff",
    },
    {
        icon: UilUsersAlt,
        heading: "Utilistateurs",
    }
];

export const CardsData = [
    {
        title: "Nombre de clinique",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilHospital,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre de réceptionnistes",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilClipboardNotes,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre de patients",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilUser,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre de médecins",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)",
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilUserMd,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },
]

export const MedecinsData = [
    {
        img: img1,
        name: " Dr Ahmed Khalki",
        specialite: "Cardiologue",
    },

      {
        img: img2,
        name: " Dr Mohamed Hmissi",
        specialite: "Pédiatre",
    },

      {
        img: img3,
        name: " Dr Amira Selmi",
        specialite: "Gynécologue",
    },

      {
        img: img4,
        name: " Dr Samia Ben Said",
        specialite: "Cardiologue",
    },
];


export const SidebarDataMedecin = [
    {
        icon: UilEstate,
        heading: "Dashboard",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion d'agenda",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion des dossiers médicaux",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion des ordonnaces",
    },
];

export const CardsDataMedecin = [
    {
        title: "Nombre des agendas",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilHospital,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre des dossiers médicaux",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilClipboardNotes,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre d'ordonnaces",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilUser,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

];

export const SidebarDataReceptionniste = [
    {
        icon: UilEstate,
        heading: "Dashboard",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion des rendez-vous",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion des patients",
    },
    {
        icon: UilClipboardAlt,
        heading: "Gestion des facturations",
    },
];

export const CardsDataReceptionniste = [
    {
        title: "Nombre des rendez-vous",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilHospital,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre des patients",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilClipboardNotes,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre des facturations",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilUser,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

];


export const SidebarDataPatient = [
    {
        icon: UilEstate,
        heading: "Dashboard",
    },
    {
        icon: UilClipboardAlt,
        heading: "Réservation des rendez-vous",
    },
    {
        icon: UilClipboardAlt,
        heading: "Paiement de facturation",
    },
    {
        icon: UilClipboardAlt,
        heading: "Consultation des documents",
    },
];

export const CardsDataPatient = [
    {
        title: "Nombre des rendez-vous",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilHospital,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

    {
        title: "Nombre des documents",
        color: {
            background: "linear-gradient(180deg, #5c496bff 0%, #783da3ff 100%)", 
            boxShadow: "0px 10px 20px 0px #e0c6f5", 
        },
        barValue: 70,
        value: "5",
        png: UilClipboardNotes,
        series: [
            {
                name: "Sales",
                data: [31, 40, 28]
            },
        ],
    },

]