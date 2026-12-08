import TechTooltip from "@/components/default/display/tech-tooltip"
import type { listProject } from "@/types/ComponentTypes"

export const listProjects: listProject[] = [
  {
    imageUrl:
      "https://ucarecdn.com/5133a09f-c7c2-4a48-b030-21a00f81c013/image.png",
    title: "PDAM Accounting & Inventory Management System",
    period: "2026 - Current",
    description:
      "Built an Accounting & Inventory Management System (Mini ERP) for PDAM accross Indonesia using NEXT.JS as a techstack. Also integrating with Core Billing Systems to automate financial workflows and accelerate reporting.",
    type: "Associated With",
    typeComponent: (
      <div className={"flex items-center gap-2"}>
        <img
          src={`https://media.licdn.com/dms/image/v2/D560BAQEBhQQgYjU8Ig/company-logo_100_100/B56Z3N_Xz0KgAI-/0/1777277435372/pt_mitra_kasih_perkasa_mkp_logo?e=1797465600&v=beta&t=wPdPUwGyCmXTvYpumOG6ki6Hn8h7a6oSmLA9enYCNuQ`}
          alt=""
          className={"size-7 rounded-full"}
        />
        <span className={"font-mono text-sm font-extralight text-white/80"}>
          PT Mitra Kasih Perkasa
        </span>
      </div>
    ),
  },
  {
    imageUrl:
      "https://ucarecdn.com/8545df8f-1b18-4a82-8e82-be4b773f14f4/image.png",
    title: "Enterprise Resource Planning (ERP)",
    period: "2024 - Current",
    description:
      "Architected a full-suite ERP system using NEXT.JS & Golang that automates workflow management and generates real-time, accurate accounting journal entries to drive operational efficiency.",
    type: "Associated With",
    typeComponent: (
      <div className={"flex items-center gap-2"}>
        <img
          src={`https://media.licdn.com/dms/image/v2/D560BAQEBhQQgYjU8Ig/company-logo_100_100/B56Z3N_Xz0KgAI-/0/1777277435372/pt_mitra_kasih_perkasa_mkp_logo?e=1797465600&v=beta&t=wPdPUwGyCmXTvYpumOG6ki6Hn8h7a6oSmLA9enYCNuQ`}
          alt=""
          className={"size-7 rounded-full"}
        />
        <span className={"font-mono text-sm font-extralight text-white/80"}>
          PT Mitra Kasih Perkasa
        </span>
      </div>
    ),
  },
  {
    imageUrl:
      "https://ucarecdn.com/89fd3a6c-613b-4ed8-bb5a-7fa8126ff2b3/Screenshot20261201at000743.png",
    title: "Dashboard Parking",
    period: "2024",
    description:
      "Contributed to the iterative development and sustainment of a parking analytics dashboard. Utilized Laravel, Vue.js, and jQuery to roll out functional enhancements and streamline debugging workflows.",
    type: "Associated With",
    typeComponent: (
      <div className={"flex items-center gap-2"}>
        <img
          src={`https://media.licdn.com/dms/image/v2/D560BAQEBhQQgYjU8Ig/company-logo_100_100/B56Z3N_Xz0KgAI-/0/1777277435372/pt_mitra_kasih_perkasa_mkp_logo?e=1797465600&v=beta&t=wPdPUwGyCmXTvYpumOG6ki6Hn8h7a6oSmLA9enYCNuQ`}
          alt=""
          className={"size-7 rounded-full"}
        />
        <span className={"font-mono text-sm font-extralight text-white/80"}>
          PT Mitra Kasih Perkasa
        </span>
      </div>
    ),
  },
  {
    imageUrl:
      "https://ucarecdn.com/a650c163-a3af-4dde-b939-dabba040d72f/Screenshot20240327225716.png",
    title: "Church Community Apps",
    period: "2022",
    description:
      "Architected and developed a community web platform using Laravel and MySQL, enabling Church members to publish, share, and engage with daily reflections.",
    liveSite: "https://77movement.com/",
    type: "Techstack",
    typeComponent: (
      <div className={"flex items-center gap-2"}>
        <div className={"flex flex-wrap gap-4"}>
          <TechTooltip
            tech={{
              title: "Laravel",
              svgUrl: "https://www.svgrepo.com/show/353985/laravel.svg",
            }}
          />
          <TechTooltip
            tech={{
              title: "MySQL",
              svgUrl:
                "https://assets.streamlinehq.com/image/private/w_300,h_300,ar_1/f_auto/v1/icons/4/mysql-wd863ki0q0cppbdr51doxj.png/mysql-mhkhxk9ooufjda6kae2pb9.png?_a=DATAiZAAZAA0",
            }}
          />
        </div>
      </div>
    ),
  },
  {
    imageUrl:
      "https://ucarecdn.com/5ebe87ed-fcfb-4130-aa5b-4cd9dc1afdad/Screenshot20240327230706.png",
    title: "SCU Website",
    period: "2021",
    description:
      "Using WordPress Elementor to redesign the SCU university website and crafting dedicated websites for each faculty (ex. FK, FITL, FAD, FEB, and others)",
    liveSite: "https://www.unika.ac.id/",
    type: "Techstack",
    typeComponent: (
      <div className={"flex items-center gap-2"}>
        <div className={"flex flex-wrap gap-4"}>
          <TechTooltip
            tech={{
              svgUrl: "https://www.svgrepo.com/show/452136/wordpress.svg",
              title: "Wordpress",
            }}
          />
          <TechTooltip
            tech={{
              svgUrl:
                "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/elementor/default.svg",
              title: "Elementor",
            }}
          />
          <TechTooltip
            tech={{
              svgUrl: "https://www.svgrepo.com/show/373669/html.svg",
              title: "HTML",
            }}
          />
          <TechTooltip
            tech={{
              svgUrl: "https://www.svgrepo.com/show/373535/css.svg",
              title: "CSS",
            }}
          />
          <TechTooltip
            tech={{
              svgUrl: "https://www.svgrepo.com/show/353925/javascript.svg",
              title: "Javascript",
            }}
          />
        </div>
      </div>
    ),
  },
]
