import { Container } from "@/components/layout/container";
import { PageMetadata } from "@/components/seo/page-metadata";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
function DevelopmentPage() {
  return (
    <>
      <PageMetadata
        title="Mission Development"
        description="See how HHCJ serves through education ministry, faith formation, and lifelong learning across schools and communities."
      />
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
              Mission Development
            </h1>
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

export const Route = createFileRoute("/apostolates/development")({
  component: DevelopmentPage,
});
