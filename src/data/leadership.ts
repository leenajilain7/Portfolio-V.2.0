export type LeadershipRole = {
  title: string;
  organization: string;
  startDate: string;
  endDate: string;
  featured?: boolean;
};

export type CommunityPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type CommunityGallery = {
  organization: string;
  photos: CommunityPhoto[];
};

export const leadershipRoles: LeadershipRole[] = [
  {
    title: "Treasurer",
    organization: "Mozilla Campus Club of SLIIT",
    startDate: "To confirm",
    endDate: "Around July 2026 · exact date to confirm",
    featured: true,
  },
  {
    title: "Subcommittee Member – TV Team and Editorial Team",
    organization: "Mozilla Campus Club of SLIIT",
    startDate: "To confirm",
    endDate: "To confirm",
  },
  {
    title: "Coordinator – Editorial Team",
    organization: "Mozilla Campus Club of SLIIT",
    startDate: "To confirm",
    endDate: "To confirm",
  },
  {
    title: "Committee Member – Design Team",
    organization: "SLIIT FOSS Community",
    startDate: "To confirm",
    endDate: "To confirm",
  },
  {
    title: "Member – IEEE Student Branch of SLIIT",
    organization: "IEEE",
    startDate: "To confirm",
    endDate: "To confirm",
  },
  {
    title: "Member – IEEE Industry Applications Society",
    organization: "IEEE",
    startDate: "To confirm",
    endDate: "To confirm",
  },
];

export const communityGalleries: CommunityGallery[] = [
  {
    organization: "Mozilla Campus Club of SLIIT",
    photos: [
      { src: "/images/communities/mozilla-gathering.jpg", alt: "Members of the Mozilla Campus Club of SLIIT together in a group photograph.", caption: "Mozilla Campus Club group photo" },
      { src: "/images/communities/mozilla-session.jpg", alt: "Members of the Mozilla Campus Club of SLIIT gathered in a technical learning space.", caption: "Members at a technical session" },
      { src: "/images/communities/mozilla-treasurer-handover.jpg", alt: "Leena receiving recognition with a Mozilla Campus Club of SLIIT member.", caption: "Treasurer recognition" },
    ],
  },
  {
    organization: "SLIIT FOSS Community",
    photos: [
      { src: "/images/communities/foss-gathering-1-original.jpg", alt: "SLIIT FOSS Community members in a group photograph.", caption: "FOSS Community group photo" },
      { src: "/images/communities/foss-gathering-2-original.jpg", alt: "A wider group photograph of SLIIT FOSS Community members.", caption: "Wider community group" },
      { src: "/images/communities/foss-community-1-original.jpg", alt: "SLIIT FOSS Community members standing together.", caption: "Community members together" },
      { src: "/images/communities/foss-community-2-original.jpg", alt: "SLIIT FOSS Community members holding recognition photographs.", caption: "Members holding recognition photos" },
      { src: "/images/communities/foss-community-session-01.jpg", alt: "Members of the SLIIT FOSS Community taking part in a shared activity.", caption: "Community activity" },
      { src: "/images/communities/foss-community-session-02.jpg", alt: "Members of the SLIIT FOSS Community gathered at a table.", caption: "Members gathered at a table" },
    ],
  },
];
