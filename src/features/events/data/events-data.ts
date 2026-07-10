export interface Event {
  id: number;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

export const eventsData: Event[] = [
  {
    id: 1,
    slug: 'annual-thanksgiving-mass-2024',
    title: 'Annual Thanksgiving Mass 2024',
    date: '2024-11-24',
    excerpt:
      "Join us for our annual Thanksgiving Mass celebrating God's blessings and our community's spirit of gratitude.",
    content:
      "We invite you to join us for our Annual Thanksgiving Mass, a cherished tradition where we gather as a community to give thanks for God's abundant blessings. This special celebration will feature beautiful hymns, heartfelt prayers, and a message of gratitude and hope. Following the Mass, we will share a fellowship meal together. All are welcome to participate in this wonderful celebration of faith and community.",
    image:
      'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop',
  },
  {
    id: 2,
    slug: 'christmas-advent-retreat-2024',
    title: 'Christmas Advent Retreat 2024',
    date: '2024-12-10',
    excerpt:
      'Prepare your heart for Christmas with our special Advent retreat featuring prayer, reflection, and community.',
    content:
      'Experience the true meaning of Advent in our peaceful retreat setting. This day-long event will include guided meditations, spiritual reflections, the celebration of Mass, and opportunities for personal prayer. Join us as we prepare our hearts to welcome the Christ Child. Light refreshments will be provided throughout the day.',
    image:
      'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    slug: 'youth-ministry-gathering',
    title: 'Youth Ministry Gathering',
    date: '2025-01-15',
    excerpt:
      'An inspiring gathering for young people to grow in faith, fellowship, and service.',
    content:
      'Calling all youth! Join us for an inspiring day of faith formation, fellowship, and fun. Our Youth Ministry Gathering will feature dynamic speakers, small group discussions, worship music, games, and opportunities to connect with other young people in the community. Lunch and snacks provided. Parents and guardians are welcome to attend.',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2088&auto=format&fit=crop',
  },
  {
    id: 4,
    slug: 'lenten-soup-supper-series',
    title: 'Lenten Soup Supper Series',
    date: '2025-02-20',
    excerpt:
      'Join us for simple meals and profound reflections during the Lenten season.',
    content:
      'Throughout Lent, we will gather each Friday evening for our traditional Soup Supper Series. These evenings will begin with Stations of the Cross, followed by a simple soup dinner and a guest speaker sharing insights on the Lenten journey. This is a wonderful opportunity for spiritual growth and community building during this sacred season.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2074&auto=format&fit=crop',
  },
  {
    id: 5,
    slug: 'easter-vigil-celebration',
    title: 'Easter Vigil Celebration',
    date: '2025-04-19',
    excerpt:
      'Celebrate the resurrection of our Lord at the most sacred liturgy of the year.',
    content:
      'The Easter Vigil is the highpoint of our liturgical year. Join us for this beautiful celebration beginning in darkness and culminating in the glorious proclamation that Christ is risen! The service will include the lighting of the new fire, the baptism of catechumens, and the joyful celebration of the Eucharist. A reception will follow in the parish hall.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2088&auto=format&fit=crop',
  },
  {
    id: 6,
    slug: 'confirmation-ceremony',
    title: 'Confirmation Ceremony',
    date: '2025-05-10',
    excerpt:
      'Witness as our young people receive the gift of the Holy Spirit in this sacred sacrament.',
    content:
      'We joyfully celebrate the Sacrament of Confirmation for our youth who have completed their preparation. Bishop Martinez will preside over this special ceremony where our confirmands will be sealed with the gift of the Holy Spirit. Please join us in prayer and celebration for these young people as they take this important step in their faith journey.',
    image:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2087&auto=format&fit=crop',
  },
  {
    id: 7,
    slug: 'community-outreach-day',
    title: 'Community Outreach Day',
    date: '2025-06-14',
    excerpt:
      'Serve our community through various outreach projects and service opportunities.',
    content:
      'Put your faith into action! Our Community Outreach Day brings together volunteers for various service projects throughout our area. Activities include visiting nursing homes, serving at the food bank, neighborhood cleanup, and more. This is a wonderful opportunity for families to serve together and make a tangible difference in our community. All ages welcome!',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2096&auto=format&fit=crop',
  },
  {
    id: 8,
    slug: 'summer-bible-school',
    title: 'Summer Bible School',
    date: '2025-07-08',
    excerpt:
      'A fun-filled week of faith, learning, and activities for children ages 5-12.',
    content:
      "Our annual Summer Bible School is back! Children will explore biblical stories through interactive lessons, crafts, music, games, and outdoor activities. Each day focuses on a different theme, helping children grow in their understanding of God's love. The week concludes with a special presentation for families. Registration is now open with limited spaces available.",
    image:
      'https://images.unsplash.com/photo-1601760562234-9814eea6663a?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 9,
    slug: 'missionary-discipleship-workshop',
    title: 'Missionary Discipleship Workshop',
    date: '2025-08-22',
    excerpt:
      'Learn how to share your faith effectively and become a missionary disciple.',
    content:
      'Are you ready to become a missionary disciple? This intensive workshop will equip you with the tools, confidence, and inspiration to share your faith with others. Led by experienced evangelists, the day will include practical sessions on sharing your testimony, answering difficult questions, and living out your faith in daily life. Materials and lunch provided.',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 10,
    slug: 'feast-of-our-lady',
    title: 'Feast of Our Lady Celebration',
    date: '2025-09-08',
    excerpt:
      'Honor the Blessed Virgin Mary with special devotions and a festive celebration.',
    content:
      'Join us in honoring the Blessed Mother on her feast day. The celebration will include a solemn Mass, a procession with the statue of Our Lady, the praying of the rosary, and Marian hymns. Following the liturgical celebration, we will enjoy cultural performances, traditional food, and fellowship. Families are encouraged to bring flowers to honor Mary.',
    image:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 11,
    slug: 'all-saints-day-celebration',
    title: 'All Saints Day Celebration',
    date: '2025-11-01',
    excerpt: 'Celebrate the saints who have gone before us in faith and glory.',
    content:
      'On this holy day of obligation, we celebrate all the saints in heaven. Our special liturgy will honor the saints who inspire us and pray for their intercession. Children are invited to dress as their favorite saint. After Mass, we will have a "Saints Parade" and share stories of these holy men and women who showed us the way to heaven.',
    image:
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 12,
    slug: 'advent-giving-tree',
    title: 'Advent Giving Tree Project',
    date: '2025-11-30',
    excerpt:
      'Share the gift of love this Advent season through our annual giving tree program.',
    content:
      'Our Advent Giving Tree returns! Beginning the first Sunday of Advent, select a tag from our giving tree to provide gifts for children and families in need. This cherished tradition allows us to be the hands and feet of Christ during this season of preparation. All gifts must be returned unwrapped by December 15th. Thank you for your generous hearts!',
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2074&auto=format&fit=crop',
  },
];
