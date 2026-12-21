/* Site-wide settings and event entries.
 * Add new photos or short video clips by appending to `window.EVENTS`.
 * Optional item fields: `featured`, `aspect` ("16/9" | "4/3" | "9/16"), `duration`.
 * Only include optional event fields (`date`, `location`) when provided.
 */

window.SITE_CONFIG = {
  title: "Program Journal",
  eyebrow: "Selected Gatherings",
  headline: "Quiet moments of service, learning, and giving.",
  lead: "A visual record of community initiatives—arpanams, donations, meditations, and gifts—curated for international readers."
};

window.EVENTS = [
  {
    id: "st-francis-daan-utsav",
    number: "01",
    category: "Daan Utsav",
    title: "St. Francis — Library Department Daan Utsav",
    description:
      "Organized with the St. Francis Library Department as part of Daan Utsav (the Festival of Giving), volunteers came together to share notebooks, pens, and essential stationery with children in the community—offering simple tools that support everyday learning.",
    media: [
      {
        type: "image",
        src: "public/media/01-st-francis-daan-utsav/03-team-distribution.jpg",
        alt: "Volunteers handing notebooks and stationery kits to a smiling boy",
        caption: "Volunteers distributing notebooks and school stationery during the drive.",
        featured: true,
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/01-st-francis-daan-utsav/02-sharing-stationery-sets.jpg",
        alt: "Volunteer presenting stationery supplies to two young girls",
        caption: "Sharing learning kits directly with the children.",
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/01-st-francis-daan-utsav/01-children-with-notebooks.jpg",
        alt: "Group of children holding notebooks and stationery supplies",
        caption: "Children gathered with their notebooks and study essentials.",
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/01-st-francis-daan-utsav/04-preparing-learning-kits.jpg",
        alt: "Volunteers assembling pens, notebooks, and stationery from a box while children wait",
        caption: "Preparing sets of notebooks, pens, and drawing supplies.",
        aspect: "16/9"
      }
    ]
  },
  {
    id: "tal-radio-book-donation-drive",
    number: "02",
    category: "Book Drive",
    title: "TAL Radio — Book Donation Drive",
    description:
      "A community book and stationery donation drive organized with TAL Radio, placing notebooks, books, and everyday study supplies directly into the hands of children—bringing volunteers and families together around the simple gift of learning.",
    media: [
      {
        type: "image",
        src: "public/media/02-tal-radio-book-donation-drive/01-group-portrait.jpg",
        alt: "Group portrait of volunteers, families, and children holding donated books and notebooks",
        caption: "Volunteers, families, and children gathered at the close of the drive.",
        featured: true,
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/02-tal-radio-book-donation-drive/02-children-with-books.jpg",
        alt: "Children seated together on a mat holding newly received notebooks and supplies",
        caption: "Children seated with their newly received notebooks and stationery.",
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/02-tal-radio-book-donation-drive/03-handing-over-stationery.jpg",
        alt: "Smiling volunteer kneeling to hand stationery and notebooks to a young girl",
        caption: "Personal moments of sharing learning kits with young readers.",
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/02-tal-radio-book-donation-drive/04-volunteers-sharing-books.jpg",
        alt: "Volunteers sorting notebooks and handing sets out while children look on",
        caption: "Sorting books and supplies for each child in line.",
        aspect: "16/9"
      },
      {
        type: "image",
        src: "public/media/02-tal-radio-book-donation-drive/05-presenting-kits.jpg",
        alt: "Volunteers presenting stationery kits to a boy surrounded by children",
        caption: "Presenting study kits together as a volunteer team.",
        aspect: "16/9"
      },
      {
        type: "video",
        src: "public/media/02-tal-radio-book-donation-drive/clip-01.mp4",
        alt: "Short vertical video clip from the TAL Radio book donation drive",
        caption: "Moment from the drive — Clip 1.",
        aspect: "9/16",
        duration: "0:05"
      },
      {
        type: "video",
        src: "public/media/02-tal-radio-book-donation-drive/clip-02.mp4",
        alt: "Short vertical video clip from the TAL Radio book donation drive",
        caption: "Moment from the drive — Clip 2.",
        aspect: "9/16",
        duration: "0:04"
      }
    ]
  },
  {
    id: "hyderabad-youth-assembly-book-drive",
    number: "03",
    category: "Book Drive",
    title: "Hyderabad Youth Assembly — Book Donation Drive",
    description:
      "A book donation initiative held with the Hyderabad Youth Assembly, bringing young people together to gather and share books for wider reading and learning—documented through six short field clips.",
    media: [
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-01.mp4",
        alt: "Video clip 1 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 1 — Highlights from the drive.",
        aspect: "9/16",
        duration: "0:17"
      },
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-02.mp4",
        alt: "Video clip 2 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 2 — Moments of sharing.",
        aspect: "9/16",
        duration: "0:14"
      },
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-03.mp4",
        alt: "Video clip 3 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 3 — Community participation.",
        aspect: "9/16",
        duration: "0:13"
      },
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-04.mp4",
        alt: "Video clip 4 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 4 — Sharing books together.",
        aspect: "9/16",
        duration: "0:11"
      },
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-05.mp4",
        alt: "Video clip 5 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 5 — Brief glimpse.",
        aspect: "9/16",
        duration: "0:04"
      },
      {
        type: "video",
        src: "public/media/03-hyderabad-youth-assembly-book-drive/clip-06.mp4",
        alt: "Video clip 6 from the Hyderabad Youth Assembly book donation drive",
        caption: "Clip 6 — Closing moment.",
        aspect: "9/16",
        duration: "0:02"
      }
    ]
  },
  {
    id: "amurt-school-bags-donation-drive",
    number: "04",
    category: "Donation Drive",
    title: "AMURT — School Bags Donation Drive",
    description:
      "A community donation drive organized with AMURT, bringing volunteers together with children and families—documented through nine photographs and five short field clips.",
    media: [
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/01-children-and-youth-group.jpg",
        alt: "Youth volunteers and children smiling together in a group photo",
        caption: "Volunteers and children gathered during the drive.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/02-community-distribution.jpg",
        alt: "Volunteers interacting with children and families during distribution",
        caption: "Sharing items with children and local families.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/03-neighborhood-gathering.jpg",
        alt: "Wide view of residents and volunteers gathered outdoors along the lane",
        caption: "Residents and volunteers assembled for the event.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/04-sharing-with-children.jpg",
        alt: "Volunteers engaging with children at the distribution point",
        caption: "Distribution moments with the neighborhood children.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/05-addressing-the-group.jpg",
        alt: "Volunteer speaking to the gathered children and families",
        caption: "Coordinating with participants during the gathering.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/06-volunteer-team-selfie.jpg",
        alt: "Volunteer team smiling together for a group photo at the venue",
        caption: "The volunteer team after the outreach.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/07-team-portrait.jpg",
        alt: "Full team portrait of volunteers standing side by side",
        caption: "Team portrait on site.",
        aspect: "3/4"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/08-speaking-with-residents.jpg",
        alt: "Volunteers in conversation with community women and residents",
        caption: "Listening and speaking with community members.",
        aspect: "3/4"
      },
      {
        type: "image",
        src: "public/media/04-amurt-school-bags-donation-drive/09-volunteers-at-venue.jpg",
        alt: "Volunteers conversing beside the event banner",
        caption: "Volunteers coordinating beside the backdrop.",
        aspect: "3/4"
      },
      {
        type: "video",
        src: "public/media/04-amurt-school-bags-donation-drive/clip-01.mp4",
        alt: "Video clip 1 from the AMURT school bags donation drive",
        caption: "Clip 1 — Drive highlight.",
        aspect: "9/16",
        duration: "0:09"
      },
      {
        type: "video",
        src: "public/media/04-amurt-school-bags-donation-drive/clip-02.mp4",
        alt: "Video clip 2 from the AMURT school bags donation drive",
        caption: "Clip 2 — Sharing school bags.",
        aspect: "9/16",
        duration: "0:05"
      },
      {
        type: "video",
        src: "public/media/04-amurt-school-bags-donation-drive/clip-03.mp4",
        alt: "Video clip 3 from the AMURT school bags donation drive",
        caption: "Clip 3 — Distribution moment.",
        aspect: "9/16",
        duration: "0:04"
      },
      {
        type: "video",
        src: "public/media/04-amurt-school-bags-donation-drive/clip-04.mp4",
        alt: "Video clip 4 from the AMURT school bags donation drive",
        caption: "Clip 4 — With the students.",
        aspect: "9/16",
        duration: "0:04"
      },
      {
        type: "video",
        src: "public/media/04-amurt-school-bags-donation-drive/clip-05.mp4",
        alt: "Video clip 5 from the AMURT school bags donation drive",
        caption: "Clip 5 — Brief glimpse.",
        aspect: "9/16",
        duration: "0:01"
      }
    ]
  },
  {
    id: "heal-foundation-interaction",
    number: "05",
    category: "Interaction",
    title: "Heal Foundation — Interaction",
    description:
      "An interactive gathering with children and volunteers alongside the Heal Foundation—a warm afternoon of conversation, connection, and shared smiles.",
    media: [
      {
        type: "image",
        src: "public/media/05-heal-foundation-interaction/01-group-interaction.jpg",
        alt: "Group portrait of smiling children and volunteers gathered together with the Heal Foundation",
        caption: "Children and volunteers gathered at the close of the interaction.",
        featured: true,
        aspect: "4/3"
      }
    ]
  },
  {
    id: "soham-foundation-interaction",
    number: "06",
    category: "Interaction",
    title: "Soham Foundation — Interaction",
    description:
      "A warm group interaction bringing together children, community hosts, and an international guest alongside the Soham Foundation—celebrated with smiles and cheerful waves.",
    media: [
      {
        type: "image",
        src: "public/media/06-soham-foundation-interaction/01-group-interaction.jpg",
        alt: "Wide group photo of children waving beside hosts and a visiting guest during the Soham Foundation interaction",
        caption: "Children, hosts, and a visiting guest gathered during the session.",
        featured: true,
        aspect: "864/371"
      }
    ]
  },
  {
    id: "singareni-children-parliament-visit",
    number: "07",
    category: "Visit",
    title: "Former British Deputy High Commissioner (AP & TS) — Visit to Singareni Children Parliament",
    description:
      "A special visit by the Former British Deputy High Commissioner for Andhra Pradesh and Telangana to the Singareni Children Parliament—celebrated through joyful connection and young voices.",
    media: [
      {
        type: "image",
        src: "public/media/07-singareni-children-parliament-visit/01-children-group-photo.jpg",
        alt: "Children of the Singareni Children Parliament smiling and making heart and peace gestures together",
        caption: "Children gathered together with smiles and peace signs.",
        featured: true,
        aspect: "991/836"
      }
    ]
  },
  {
    id: "material-distribution",
    number: "08",
    category: "Distribution",
    title: "Material Distribution",
    description:
      "An evening learning-material distribution supported by AMURT (Ananda Marga Universal Relief Team Global), sharing a classroom board with stand, school bags, notebooks, and simple essentials with children in the community.",
    media: [
      {
        type: "image",
        src: "public/media/08-material-distribution/02-children-with-bags-and-board.jpg",
        alt: "Children seated with new school bags and notebooks waving beneath the AMURT banner",
        caption: "Children gathered with their school bags and materials beside the AMURT banner.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/08-material-distribution/01-blackboard-and-materials.jpg",
        alt: "Volunteers and children standing beside a donated green blackboard and stand",
        caption: "Presenting a teaching board and stand alongside school bags and supplies.",
        aspect: "4/3"
      }
    ]
  },
  {
    id: "dissom-foundation-interaction",
    number: "09",
    category: "Interaction",
    title: "Dissom Foundation — Interaction",
    description:
      "A community interaction hosted with the Dissom Foundation, bringing volunteers, mentors, and children together for open conversation and warm connection.",
    media: [
      {
        type: "image",
        src: "public/media/09-dissom-foundation-interaction/01-group-portrait.jpg",
        alt: "Large group portrait of smiling children, mentors, and volunteers with the Dissom Foundation",
        caption: "Children, mentors, and guests gathered together after the session.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/09-dissom-foundation-interaction/02-interaction-moment.jpg",
        alt: "Young host smiling while speaking with seated children and volunteers outdoors",
        caption: "Sharing a moment of conversation with the children.",
        aspect: "4/3"
      }
    ]
  },
  {
    id: "christmas-celebration",
    number: "10",
    category: "Celebration",
    title: "Christmas Celebration",
    description:
      "An evening Christmas celebration with children gathered in Santa hats around a cake—filled with laughter, warmth, and the simple joy of celebrating together.",
    media: [
      {
        type: "image",
        src: "public/media/10-christmas-celebration/01-christmas-cake-gathering.jpg",
        alt: "Children wearing Santa hats gathered warmly around a Christmas cake in the evening",
        caption: "Gathering around the cake in Santa hats.",
        aspect: "3/4"
      },
      {
        type: "image",
        src: "public/media/10-christmas-celebration/02-evening-celebration.jpg",
        alt: "Smiling host seated among children wearing Santa hats during the evening celebration",
        caption: "Smiles and festive moments together.",
        aspect: "3/4"
      }
    ]
  },
  {
    id: "meeting-danasari-anasuya",
    number: "11",
    category: "Meeting",
    title: "Meeting with Danasari Anasuya Ma'am — Minister for Women and Child Welfare, Telangana State",
    description:
      "A meeting with Danasari Anasuya, Minister for Women and Child Welfare, Telangana State, marking an encouraging moment of dialogue in support of women and children.",
    media: [
      {
        type: "image",
        src: "public/media/11-meeting-danasari-anasuya/01-meeting-portrait.jpg",
        alt: "Portrait from the meeting with Danasari Anasuya, Minister for Women and Child Welfare, Telangana State",
        caption: "With Danasari Anasuya Ma'am, Minister for Women and Child Welfare, Telangana State.",
        featured: true,
        aspect: "1030/1319"
      }
    ]
  },
  {
    id: "wipro-desk-and-mentorship",
    number: "12",
    category: "Education",
    title: "Wipro — Student Desks & Mentorship Interaction",
    description:
      "A warm corporate outreach session hosted at Wipro, where volunteers welcomed students to decorated desks bearing messages of encouragement—including “Where BIG Ideas Take Seat!” and “From Our Team To Your Dreams.”",
    media: [
      {
        type: "image",
        src: "public/media/12-wipro-desk-and-mentorship/01-big-ideas-desk.jpg",
        alt: "Mentor speaking with a student at a decorated desk reading Where BIG Ideas Take Seat at Wipro",
        caption: "One-on-one encouragement at the desk — “Where BIG Ideas Take Seat!”",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/12-wipro-desk-and-mentorship/02-team-to-dreams-desk.jpg",
        alt: "Two smiling students seated at a desk reading From Our Team To Your Dreams alongside volunteers",
        caption: "Students welcomed by volunteers — “From Our Team To Your Dreams.”",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/12-wipro-desk-and-mentorship/03-student-mentor-exchange.jpg",
        alt: "Smiling young student holding a card while speaking with a Wipro volunteer",
        caption: "A joyful moment exchanging notes during the visit.",
        aspect: "3/4"
      }
    ]
  },
  {
    id: "girls-education-awareness-walk",
    number: "13",
    category: "Awareness",
    title: "Girls' Education & Rights — Community Awareness Walk",
    description:
      "A youth-led awareness session and neighborhood walk championing girls' education and dignity—pairing hand-painted posters with peer conversation across the community.",
    media: [
      {
        type: "image",
        src: "public/media/13-girls-education-awareness-walk/01-awareness-poster-portrait.jpg",
        alt: "Young leader beside a hand-painted poster advocating for girls' education and voice",
        caption: "Standing beside a hand-painted poster advocating for girls' voice and education.",
        featured: true,
        aspect: "1200/801"
      },
      {
        type: "image",
        src: "public/media/13-girls-education-awareness-walk/02-youth-discussion-circle.jpg",
        alt: "Young leader speaking earnestly in a peer discussion circle of girls and boys",
        caption: "Leading an open community discussion with young peers.",
        aspect: "1200/801"
      },
      {
        type: "image",
        src: "public/media/13-girls-education-awareness-walk/03-community-poster-walk.jpg",
        alt: "Smiling youth leader walking through the neighborhood with children carrying rolled posters",
        caption: "Carrying rolled awareness posters together through the lane.",
        aspect: "1200/801"
      },
      {
        type: "image",
        src: "public/media/13-girls-education-awareness-walk/04-neighborhood-gathering.jpg",
        alt: "Children and youth gathered outdoors holding rolled awareness posters",
        caption: "Children gathered outdoors during the awareness walk.",
        aspect: "4/3"
      },
      {
        type: "image",
        src: "public/media/13-girls-education-awareness-walk/05-group-portrait-with-posters.jpg",
        alt: "Group portrait of children and youth standing together holding rolled posters",
        caption: "Participants standing together with their rolled posters.",
        aspect: "4/3"
      }
    ]
  },
  {
    id: "loyola-college-literacy-day",
    number: "14",
    category: "Literacy Day",
    date: "8 September 2026",
    location: "Hyderabad",
    title: "Loyola College — Literacy Day",
    description:
      "A Literacy Day gathering with Loyola College student volunteers and local children—bringing together chalkboard lessons, conversation, and learning pouches to celebrate the joy of reading and writing.",
    media: [
      {
        type: "image",
        src: "public/media/14-loyola-college-literacy-day/01-group-thumbs-up.jpg",
        alt: "Loyola College volunteers and children giving thumbs up with their new learning pouches",
        caption: "Volunteers and children celebrating together with learning pouches.",
        aspect: "3/4",
        position: "center 18%"
      },
      {
        type: "image",
        src: "public/media/14-loyola-college-literacy-day/05-group-celebration.jpg",
        alt: "Smiling volunteers and children gathered indoors giving thumbs up and heart gestures",
        caption: "Group moment with the children and student volunteers.",
        aspect: "3/4",
        position: "center 78%"
      },
      {
        type: "image",
        src: "public/media/14-loyola-college-literacy-day/02-literacy-day-session.jpg",
        alt: "Student volunteers standing beside a chalkboard reading National Literacy Day in front of seated children",
        caption: "Opening the Literacy Day session with the children.",
        aspect: "3/4"
      },
      {
        type: "image",
        src: "public/media/14-loyola-college-literacy-day/03-sharing-stationery-pouches.jpg",
        alt: "Volunteer handing out stationery pouches to children seated indoors",
        caption: "Sharing stationery pouches and study essentials.",
        aspect: "3/4"
      },
      {
        type: "image",
        src: "public/media/14-loyola-college-literacy-day/04-chalkboard-art.jpg",
        alt: "Green chalkboard illustrated with National Literacy Day chalk lettering, books, and pens",
        caption: "Chalkboard welcome for Literacy Day.",
        aspect: "3/4"
      },
      {
        type: "video",
        src: "public/media/14-loyola-college-literacy-day/clip-01.mp4",
        alt: "Short vertical video clip 1 from Loyola College Literacy Day",
        caption: "Literacy Day — Clip 1.",
        aspect: "9/16",
        duration: "0:14"
      },
      {
        type: "video",
        src: "public/media/14-loyola-college-literacy-day/clip-02.mp4",
        alt: "Short vertical video clip 2 from Loyola College Literacy Day",
        caption: "Literacy Day — Clip 2.",
        aspect: "9/16",
        duration: "0:07"
      }
    ]
  }
];
