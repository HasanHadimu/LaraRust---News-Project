
use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::Throttle;
use laravel::prelude::*;
use laravel::routing::resource;

use crate::http::handlers::auth::{
    new_passwords,
    password_reset_links,
    registrations,
    sessions,
};

use crate::http::handlers::{
    berita,
    dashboard,
    permissions,
    profile,
    profile_password,
    roles,
    users,
    welcome,
};

pub fn routes(route: &mut Router) {
    // =====================================================
    // PUBLIC ROUTES
    // =====================================================

    route.get("/", welcome::show);

    // =====================================================
    // GUEST ROUTES
    // =====================================================

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", sessions::create);
        route.post("/login", sessions::store);

        route.get("/register", registrations::create);
        route.post("/register", registrations::store);

        route.get("/forgot-password", password_reset_links::create);

        route
            .post("/forgot-password", password_reset_links::store)
            .middleware(Throttle::per_minute(6).bucket("passwords"));

        route.get("/reset-password/{token}", new_passwords::create);

        route
            .post("/reset-password", new_passwords::store)
            .middleware(Throttle::per_minute(6).bucket("passwords"));
    });

    // =====================================================
    // AUTHENTICATED ROUTES
    // =====================================================

    route.middleware(Authenticate).group(|route| {
        // AUTH
        route.post("/logout", sessions::destroy);

        // DASHBOARD
        route.get("/dashboard", dashboard::show);

        // PROFILE
        route.get("/profile", profile::edit);
        route.put("/profile", profile::update);
        route.delete("/profile", profile::destroy);
        route.put("/profile/password", profile_password::update);

        // =================================================
        // BERITA CRUD
        // =================================================

        route.get("/berita", berita::index);
        route.get("/berita/create", berita::create_form);
        route.post("/berita", berita::store);

        route.get("/berita/{berita}", berita::show);
        route.get("/berita/{berita}/edit", berita::edit_form);
        route.put("/berita/{berita}", berita::update);
        route.delete("/berita/{berita}", berita::destroy);

        // =================================================
        // USERS
        // =================================================

        resource!(users);

        // =================================================
        // ROLES
        // =================================================

        resource!(roles::{index, create, store, edit, update, destroy});

        // =================================================
        // PERMISSIONS
        // =================================================

        resource!(permissions::{index, create, store, edit, update, destroy});
    });

    // =====================================================
    // FALLBACK
    // =====================================================

    route.fallback(async || laravel::abort(404));
}
