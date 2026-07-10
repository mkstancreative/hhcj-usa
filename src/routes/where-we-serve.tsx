import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Card } from '@/components/ui/card';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { MapPin } from 'lucide-react';

const communities = [
  {
    name: 'Pearland',
    subtitle: 'Ancilla Community',
    address: '3614 Englewood Drive, Pearland, Texas 77584',
    type: 'Mission House',
    image: '/3.jpg',
    description:
      'The apostolate of Ancilla community include: Health care, administration and pastoral.',
  },
  {
    name: 'Houston',
    subtitle: 'Providence Community',
    address: '7918 El Pico Drive, Houston, Texas 77083',
    image: '/pre-2.jpeg',
    description:
      "The HHCJ Providence Community is situated in Houston TX. The Sisters, as part of their primary apostolates, are engaged in a broad ministry of evangelization in the Church. They are engaging in Healthcare Services in Hospital/Nursing homes. In addition, the Sisters are involved in different Parishes as Extraordinary Ministers and Lectors, Pastoral Council, Archdiocesan Pastoral Council, and Representative of Women Religious in the Archdiocese of Galveston-Houston. They also serve as Health Coordinator at Saint Justin Martyr Parish, Houston and as Spiritual Director of Saint Vincent de Paul at St. Thomas Aquinas and Theresa's Parish respectively.",
  },
  {
    name: 'South Houston',
    subtitle: 'Mother Charles Walker Community',
    address: '8011 Arletta Street, Houston, Texas 77061',
    image: '/mother-community.jpeg',
    description:
      'HHCJ Mother Mary Charles Magdalen Walker (MMCW) Community, at Arletta Street, Houston Texas, started on July 1st, 2015. On July 18th, 2015, the Community was officially opened and blessed with the celebration of the Holy Mass. Following the footsteps of MMCW our founder, the members of this community participate in different kinds of apostolates including; Healthcare Services, Social/Pastoral Ministries, (Development Office). The Sister Nurse serves at Memorial Hermann Hospital and Brian Wood Rehabilitation/Long-Term Care Facility in Houston. Sharing their individual talents in the services of God and Humanity, the Sisters are also involved in Parish Ministries at St. Christopher Parish, Houston as Lectors and in the Music Ministry. Likewise, they organize and teach Faith Formation Classes for First Holy Communion and Confirmation at St. Philip Neri Parish, Houston and at the Igbo Catholic Community Center Houston.',
  },
  {
    name: 'HHCJ Galveston Community',
    address: '1302 Broadway Street, Galveston, Texas 77550',
    image: '/gal.jpeg',
    description:
      'HHCJ Galveston Community, was opened and blessed on February 4, 2020. Following the mandate of our Lord Jesus Christ "go therefore make disciples of all nations… (Matthew 28:19-20) The four Sisters assigned to this Community are engaged in the following apostolates as: Director of Religious Education, Coordinator of Family life and Pastoral Ministries, Teaching and Healthcare Services. The Church Community in Galveston is so unique, it is made of six parishes under Holy Family Parish where the sisters worship. Thus, the sisters also serve as Lectors and Eucharistic Ministers. They help in feeding the homeless at "Christus Our Daily Bread Shelter and Services" and also engage in home visitation.',
  },
  {
    name: 'HHCJ Florida Community',
    address: '6019 Lakeside Dr. Lutz, FL 33558',
    image: '/florida.jpeg',
    description:
      "The presence of the Congregation of the Handmaids of the Holy Child Jesus was first, in Tampa, Florida on June 20, 1995 and on July 9 the Sisters were officially welcomed in the Diocese of St. Petersburg. The Community is currently relocated at Lakeside Drive, Lutz, Florida. The Sisters moved to the new location on July 31, 2020. From 1995 to present the Sisters have followed the footsteps of our Mother Foundress, Mother Mary Charles Walker in serving actively in our different parishes as CCD/CCE teachers, Eucharistic ministers, Lectors, and Youth ministers. The sisters' presence has also been felt in the Diocese as they serve in different Committees and Commissions. Visitation to assisted living homes, nursing homes, and family homes are also part of the community's service to God's people.",
  },
  {
    name: 'HHCJ Washington Community',
    address: '2028 15th Street NW 20009',
    image: '/wash.jpeg',
  },
  {
    name: 'Maryland Community',
    subtitle: 'Silver Spring Maryland',
    address: '10310 Parkman Road, Silver Spring, MD 20903',
    image: '/mary-land.jpeg',
    description:
      'The HHCJ Community in Silver Spring, Maryland was erected with the arrival of the sisters on February 26, 2020. On March 29, 2020, the Community was officially blessed and opened to continue the mission of the Handmaids into the future. Faithful to our heritage and to our motto of "Love and Service", the sisters, as part of their primary apostolates are engaged in a broad ministry of evangelization in the field of Pastoral Care of Migrants, Refugees and Travelers, at the United States Conference of Catholic Bishops; Nursing and Healthcare Services in Hospital, and Coordinating Healthcare Network at Catholic Charities, Washington D.C. In addition, the sisters are involved in different parishes as Extraordinary Ministers and Lectors, both at the parish, Nativity Catholic Church and at the Basilica of the National Shrine of Immaculate Conception. The sisters help in coordinating activities of the Blessed Iwene Tansi Ibgo Catholic community at St. Luke\'s Catholic Church. We are involved in the Choir, Spiritual direction for the Catholic Women Organization and assist the youths and young adults to strengthen their faith and have active participation. We helped develop a more strategic collaboration plan with the Archdiocese of Washington in the ministry of caring for the Igbo Catholics. Through this avenue, Igbo Catholic community was revived. Our involvement helped in expanding outreach and in making the Igbo Catholic Community more visible.The sisters offer those they serve the opportunity to see their roles as Christians as they serve in an atmosphere of hospitality and support.',
  },
];

/**
 * Where We Serve page
 */
function WhereWeServePage() {
  return (
    <>
      <PageMetadata title="Where We Serve" description="Explore HHCJ USA Province communities in Texas, Florida, Washington, DC, and Maryland, and learn how the sisters serve through evangelization, healthcare, and pastoral ministry." />
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Where We Serve
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Communities spreading love and service across the United States
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Communities Grid */}
      <section className="py-20 bg-background">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="space-y-12"
          >
            {communities.map((community, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <div
                    className={`grid grid-cols-1 ${community.description ? 'lg:grid-cols-2' : ''} gap-0`}
                  >
                    {/* Image */}
                    <div
                      className={`relative h-64 ${community.description ? 'lg:h-auto' : ''} overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent z-10" />
                      <img
                        src={community.image}
                        alt={community.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-12">
                      {community.subtitle && (
                        <p className="text-sm font-medium text-black mb-2 tracking-wide uppercase">
                          {community.subtitle}
                        </p>
                      )}
                      <h3 className="font-serif text-3xl md:text-4xl mb-4">
                        {community.name}
                      </h3>
                      <div className="flex items-start gap-2 mb-4">
                        <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                        <p className="text-muted-foreground">
                          {community.address}
                        </p>
                      </div>
                      {community.type && (
                        <p className="text-sm font-medium text-primary mb-4">
                          {community.type}
                        </p>
                      )}
                      {community.description && (
                        <p className="text-muted-foreground leading-relaxed">
                          {community.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Mission Development Office */}
      <section className="py-20 bg-muted">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              Mission Development Office
            </h2>
            <div className="bg-background/50 rounded-3xl p-8 md:p-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The Congregation of the Handmaids of the Holy Child Jesus runs a
                Development Office, based in South Houston, Texas at 8011
                Arletta Street, Houston, Texas 77061. This office is responsible
                for fundraising for African Missions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Development Office collaborates with the
                Archdioceses/Dioceses in the United States and makes Parish
                Appeals for their Mission in Africa.
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Sister Students */}
      <section className="py-20 bg-linear-to-br from-primary/5 to-secondary/10">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-6">
              Sister Students
            </h2>
            <div className="bg-background rounded-3xl p-8 md:p-12 shadow-xl">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our Sister Students are enjoying their studies through the
                benevolence of the Sisters of Mercy of North America at College
                of Saint Mary, Omaha. Their course of studies ranges from
                Secondary Education with an endorsement in Language Arts, Music,
                Theology, Applied Psychology and Human Services and Nursing. All
                for the service of humanity.
              </p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Prayer Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-accent/5 to-background">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-8">
              Prayer to Obtain Special Favours Through Our Mother Foundress
            </h2>
            <div className="bg-background/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-primary/10">
              <div className="space-y-6 text-lg text-foreground/90 leading-relaxed">
                <p>
                  O God, in Your inscrutable Providence, you chose your
                  Handmaid, Mother Mary Charles Magdalen Walker, as an
                  instrument for the evangelization and sanctification of your
                  people.
                </p>
                <p>
                  You filled her with an extraordinary missionary zeal and
                  ardent charity, which impelled her to found the congregation
                  of the Handmaids of the Holy Child Jesus, to continue this
                  work of Christ&apos;s saving mission in the Church especially
                  among the women, the children and the suffering poor of
                  Christ, in the spirit of Mary, your first Handmaid.
                </p>
                <p>
                  We humbly pray You, in Your merciful love, through the
                  compassionate Heart of Your Son, Jesus, to make her presence
                  with You in heaven known and by her intercession grant the
                  petition we now make to You in faith{' '}
                  <span className="italic text-muted-foreground">
                    (mention your petition)
                  </span>
                </p>
                <p>
                  Be pleased to grant also that the members of this Congregation
                  may remain always united and be ever imbued with and inspired
                  by her apostolic zeal and charity.
                </p>
                <p>
                  We make this prayer in the name of Jesus, the Lord.{' '}
                  <span className="font-semibold">Amen.</span>
                </p>
                <div className="pt-6 border-t border-border/50">
                  <p className="italic text-muted-foreground text-base">
                    Pray: One Our Father, One Hail Mary and One Glory be…
                  </p>
                </div>
                <p className="font-serif text-xl text-primary pt-4">
                  Mother Mary Charles Magdalen Walker, Servant of God, pray for
                  us.
                </p>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/where-we-serve')({
  component: WhereWeServePage,
});
