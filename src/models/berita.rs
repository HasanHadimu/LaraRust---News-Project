use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct Berita {
    pub id: i64,
    pub judul: String,
    pub slug: String,
    pub kategori: String,
    pub ringkasan: String,
    pub konten: String,
    pub gambar: Option<String>,
    pub penulis: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Berita)]
pub struct BeritaFactory;

impl BeritaFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Berita> {
        create!(Berita {
            judul: fake.sentence(),
            slug: fake.slug(),
            kategori: "Akademik",
            ringkasan: fake.paragraph(),
            konten: fake.paragraphs(3),
            gambar: None::<String>,
            penulis: "Humas UMP",
        })
    }
}