use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("beritas", |table| {
            table.id();
            table.string("judul");
            table.string("slug").unique();
            table.string("kategori");
            table.text("ringkasan");
            table.text("konten");
            table.string("gambar").nullable();
            table.string("penulis");
            table.timestamps();
        })
        .await
}