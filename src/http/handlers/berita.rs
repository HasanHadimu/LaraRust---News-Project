use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Berita;

// ==========================================
// INPUT DTO
// ==========================================

#[laravel::input(fills = Berita)]
#[validate(anyone)]
pub struct StoreBeritaInput {
    #[validate(required, max_length(255))]
    pub judul: String,

    #[validate(required, max_length(255))]
    pub slug: String,

    #[validate(required, max_length(100))]
    pub kategori: String,

    #[validate(required)]
    pub ringkasan: String,

    #[validate(required)]
    pub konten: String,

    #[serde(default)]
    pub gambar: Option<String>,

    #[validate(required, max_length(255))]
    pub penulis: String,
}

#[laravel::input(fills = Berita)]
#[validate(anyone)]
pub struct UpdateBeritaInput {
    #[validate(required, max_length(255))]
    pub judul: String,

    #[validate(required, max_length(255))]
    pub slug: String,

    #[validate(required, max_length(100))]
    pub kategori: String,

    #[validate(required)]
    pub ringkasan: String,

    #[validate(required)]
    pub konten: String,

    #[serde(default)]
    pub gambar: Option<String>,

    #[validate(required, max_length(255))]
    pub penulis: String,
}

// ==========================================
// HANDLERS
// ==========================================

pub async fn index() -> laravel::Result<Page> {
    let berita = Berita::query()
        .order_by(Berita::created_at.desc())
        .get()
        .await?;

    Ok(inertia::render("Berita/Index", props! { berita }))
}

pub async fn create_form() -> laravel::Result<Page> {
    Ok(inertia::render("Berita/Create", ()))
}

pub async fn store(
    Valid(input): Valid<StoreBeritaInput>,
) -> laravel::Result<Redirect> {
    let _berita = create!(Berita { ..input }).await?;

    inertia::flash("success", "Berita berhasil ditambahkan!")?;

    Ok(Redirect::to("/berita"))
}

pub async fn show(berita: Berita) -> laravel::Result<Page> {
    Ok(inertia::render("Berita/Show", props! { berita }))
}

pub async fn edit_form(berita: Berita) -> laravel::Result<Page> {
    Ok(inertia::render("Berita/Edit", props! { berita }))
}



pub async fn update(
    mut berita: Berita,
    Valid(input): Valid<UpdateBeritaInput>,
) -> laravel::Result<Redirect> {
    update!(berita { ..input }).await?;

    inertia::flash("success", "Berita berhasil diperbarui!")?;

    Ok(Redirect::to("/berita"))
}

pub async fn destroy(berita: Berita) -> laravel::Result<Redirect> {
    berita.delete().await?;

    inertia::flash("success", "Berita berhasil dihapus!")?;

    Ok(Redirect::to("/berita"))
}