-- ============================================================
-- TRAVORA DATABASE SCHEMA
-- Tables: profiles, operators, destinations, tours,
--         bookings, payments, reviews
-- ============================================================

-- 1. Helper: updated_at timestamp trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. PROFILES (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'traveller'
    CHECK (role IN ('traveller', 'operator', 'admin')),
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  country TEXT,
  preferred_currency TEXT NOT NULL DEFAULT 'USD'
    CHECK (char_length(preferred_currency) = 3),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. OPERATORS
CREATE TABLE IF NOT EXISTS public.operators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  logo_url TEXT,
  cover_image_url TEXT,
  website_url TEXT,
  contact_email TEXT,
  contact_phone TEXT,
  country TEXT,
  city TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'verified', 'rejected', 'suspended')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. DESTINATIONS
CREATE TABLE IF NOT EXISTS public.destinations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL,
  region TEXT,
  description TEXT,
  hero_image_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'inactive', 'draft')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. TOURS
CREATE TABLE IF NOT EXISTS public.tours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operator_id UUID NOT NULL REFERENCES public.operators(id) ON DELETE CASCADE,
  destination_id UUID NOT NULL REFERENCES public.destinations(id) ON DELETE RESTRICT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT,
  description TEXT,
  duration_days INTEGER NOT NULL CHECK (duration_days > 0),
  duration_nights INTEGER NOT NULL DEFAULT 0 CHECK (duration_nights >= 0),
  price_amount NUMERIC(12,2) NOT NULL CHECK (price_amount >= 0),
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (char_length(currency) = 3),
  max_guests INTEGER NOT NULL CHECK (max_guests > 0),
  cover_image_url TEXT,
  gallery_urls TEXT[] NOT NULL DEFAULT '{}',
  included_items TEXT[] NOT NULL DEFAULT '{}',
  excluded_items TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'pending_review', 'published', 'rejected', 'archived')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. BOOKINGS
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference TEXT NOT NULL UNIQUE
    DEFAULT ('TRV-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
  tour_id UUID NOT NULL REFERENCES public.tours(id) ON DELETE RESTRICT,
  traveller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  operator_id UUID NOT NULL REFERENCES public.operators(id) ON DELETE RESTRICT,
  travel_date DATE NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count > 0),
  total_amount NUMERIC(12,2) NOT NULL CHECK (total_amount >= 0),
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (char_length(currency) = 3),
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'rejected')),
  special_requests TEXT,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. PAYMENTS
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  payer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  currency TEXT NOT NULL DEFAULT 'USD' CHECK (char_length(currency) = 3),
  payment_method TEXT NOT NULL,
  provider_reference TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'processing', 'paid', 'failed', 'refunded', 'partially_refunded')),
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. REVIEWS
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE SET NULL,
  tour_id UUID NOT NULL REFERENCES public.tours(id) ON DELETE CASCADE,
  traveller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  operator_id UUID NOT NULL REFERENCES public.operators(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  comment TEXT,
  status TEXT NOT NULL DEFAULT 'published'
    CHECK (status IN ('pending', 'published', 'hidden', 'flagged')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_operators_profile_id ON public.operators(profile_id);
CREATE INDEX IF NOT EXISTS idx_operators_status ON public.operators(status);
CREATE INDEX IF NOT EXISTS idx_operators_slug ON public.operators(slug);
CREATE INDEX IF NOT EXISTS idx_destinations_slug ON public.destinations(slug);
CREATE INDEX IF NOT EXISTS idx_destinations_status ON public.destinations(status);
CREATE INDEX IF NOT EXISTS idx_destinations_country ON public.destinations(country);
CREATE INDEX IF NOT EXISTS idx_tours_operator_id ON public.tours(operator_id);
CREATE INDEX IF NOT EXISTS idx_tours_destination_id ON public.tours(destination_id);
CREATE INDEX IF NOT EXISTS idx_tours_status ON public.tours(status);
CREATE INDEX IF NOT EXISTS idx_tours_slug ON public.tours(slug);
CREATE INDEX IF NOT EXISTS idx_tours_price ON public.tours(price_amount);
CREATE INDEX IF NOT EXISTS idx_bookings_tour_id ON public.bookings(tour_id);
CREATE INDEX IF NOT EXISTS idx_bookings_traveller_id ON public.bookings(traveller_id);
CREATE INDEX IF NOT EXISTS idx_bookings_operator_id ON public.bookings(operator_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_travel_date ON public.bookings(travel_date);
CREATE INDEX IF NOT EXISTS idx_payments_booking_id ON public.payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_payments_payer_id ON public.payments(payer_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);
CREATE INDEX IF NOT EXISTS idx_reviews_tour_id ON public.reviews(tour_id);
CREATE INDEX IF NOT EXISTS idx_reviews_traveller_id ON public.reviews(traveller_id);
CREATE INDEX IF NOT EXISTS idx_reviews_operator_id ON public.reviews(operator_id);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON public.reviews(status);

-- ============================================================
-- UPDATED_AT TRIGGERS
-- ============================================================
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_operators_updated_at ON public.operators;
CREATE TRIGGER trg_operators_updated_at
  BEFORE UPDATE ON public.operators
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_destinations_updated_at ON public.destinations;
CREATE TRIGGER trg_destinations_updated_at
  BEFORE UPDATE ON public.destinations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_tours_updated_at ON public.tours;
CREATE TRIGGER trg_tours_updated_at
  BEFORE UPDATE ON public.tours
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_bookings_updated_at ON public.bookings;
CREATE TRIGGER trg_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_payments_updated_at ON public.payments;
CREATE TRIGGER trg_payments_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_reviews_updated_at ON public.reviews;
CREATE TRIGGER trg_reviews_updated_at
  BEFORE UPDATE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- AUTH TRIGGER: AUTO-CREATE PROFILE ON SIGNUP
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- HELPER FUNCTIONS (SECURITY DEFINER TO AVOID RLS RECURSION)
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER SET search_path = public STABLE;

CREATE OR REPLACE FUNCTION public.get_my_operator_id()
RETURNS UUID AS $$
  SELECT id FROM public.operators
  WHERE profile_id = auth.uid()
  LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER SET search_path = public STABLE;

-- ============================================================
-- ROLE PROTECTION TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION public.protect_profile_role()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF auth.uid() IS NULL
       OR COALESCE(auth.jwt() ->> 'role', '') = 'service_role'
       OR public.is_admin() THEN
      NULL;
    ELSE
      RAISE EXCEPTION 'Unauthorized: cannot modify profile role';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS trg_protect_profile_role ON public.profiles;
CREATE TRIGGER trg_protect_profile_role
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_role();

-- ============================================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES: PROFILES
-- ============================================================
DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_select_own_or_admin"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "profiles_update_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_update_own_or_admin"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (auth.uid() = id OR public.is_admin());

-- ============================================================
-- RLS POLICIES: OPERATORS
-- ============================================================
DROP POLICY IF EXISTS "operators_select_verified_or_own_or_admin" ON public.operators;
CREATE POLICY "operators_select_verified_or_own_or_admin"
  ON public.operators FOR SELECT
  USING (
    status = 'verified'
    OR profile_id = auth.uid()
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "operators_insert_own" ON public.operators;
CREATE POLICY "operators_insert_own"
  ON public.operators FOR INSERT
  WITH CHECK (profile_id = auth.uid());

DROP POLICY IF EXISTS "operators_update_own_or_admin" ON public.operators;
CREATE POLICY "operators_update_own_or_admin"
  ON public.operators FOR UPDATE
  USING (profile_id = auth.uid() OR public.is_admin())
  WITH CHECK (profile_id = auth.uid() OR public.is_admin());

-- ============================================================
-- RLS POLICIES: DESTINATIONS
-- ============================================================
DROP POLICY IF EXISTS "destinations_select_active_or_admin" ON public.destinations;
CREATE POLICY "destinations_select_active_or_admin"
  ON public.destinations FOR SELECT
  USING (status = 'active' OR public.is_admin());

DROP POLICY IF EXISTS "destinations_manage_admin" ON public.destinations;
CREATE POLICY "destinations_manage_admin"
  ON public.destinations FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- RLS POLICIES: TOURS
-- ============================================================
DROP POLICY IF EXISTS "tours_select_published_or_own_or_admin" ON public.tours;
CREATE POLICY "tours_select_published_or_own_or_admin"
  ON public.tours FOR SELECT
  USING (
    status = 'published'
    OR operator_id = public.get_my_operator_id()
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "tours_insert_own_operator" ON public.tours;
CREATE POLICY "tours_insert_own_operator"
  ON public.tours FOR INSERT
  WITH CHECK (operator_id = public.get_my_operator_id());

DROP POLICY IF EXISTS "tours_update_own_operator_or_admin" ON public.tours;
CREATE POLICY "tours_update_own_operator_or_admin"
  ON public.tours FOR UPDATE
  USING (operator_id = public.get_my_operator_id() OR public.is_admin())
  WITH CHECK (operator_id = public.get_my_operator_id() OR public.is_admin());

DROP POLICY IF EXISTS "tours_delete_own_operator_or_admin" ON public.tours;
CREATE POLICY "tours_delete_own_operator_or_admin"
  ON public.tours FOR DELETE
  USING (operator_id = public.get_my_operator_id() OR public.is_admin());

-- ============================================================
-- RLS POLICIES: BOOKINGS
-- ============================================================
DROP POLICY IF EXISTS "bookings_select_own_or_operator_or_admin" ON public.bookings;
CREATE POLICY "bookings_select_own_or_operator_or_admin"
  ON public.bookings FOR SELECT
  USING (
    traveller_id = auth.uid()
    OR operator_id = public.get_my_operator_id()
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "bookings_insert_traveller" ON public.bookings;
CREATE POLICY "bookings_insert_traveller"
  ON public.bookings FOR INSERT
  WITH CHECK (traveller_id = auth.uid());

DROP POLICY IF EXISTS "bookings_update_operator_or_admin" ON public.bookings;
CREATE POLICY "bookings_update_operator_or_admin"
  ON public.bookings FOR UPDATE
  USING (operator_id = public.get_my_operator_id() OR public.is_admin())
  WITH CHECK (operator_id = public.get_my_operator_id() OR public.is_admin());

-- ============================================================
-- RLS POLICIES: PAYMENTS
-- ============================================================
DROP POLICY IF EXISTS "payments_select_own_or_operator_or_admin" ON public.payments;
CREATE POLICY "payments_select_own_or_operator_or_admin"
  ON public.payments FOR SELECT
  USING (
    payer_id = auth.uid()
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = payments.booking_id
        AND b.operator_id = public.get_my_operator_id()
    )
  );

DROP POLICY IF EXISTS "payments_admin_manage" ON public.payments;
CREATE POLICY "payments_admin_manage"
  ON public.payments FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================
-- RLS POLICIES: REVIEWS
-- ============================================================
DROP POLICY IF EXISTS "reviews_select_published_or_own_or_admin" ON public.reviews;
CREATE POLICY "reviews_select_published_or_own_or_admin"
  ON public.reviews FOR SELECT
  USING (
    status = 'published'
    OR traveller_id = auth.uid()
    OR operator_id = public.get_my_operator_id()
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "reviews_insert_own_traveller" ON public.reviews;
CREATE POLICY "reviews_insert_own_traveller"
  ON public.reviews FOR INSERT
  WITH CHECK (traveller_id = auth.uid());

DROP POLICY IF EXISTS "reviews_update_own_or_admin" ON public.reviews;
CREATE POLICY "reviews_update_own_or_admin"
  ON public.reviews FOR UPDATE
  USING (traveller_id = auth.uid() OR public.is_admin())
  WITH CHECK (traveller_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "reviews_delete_own_or_admin" ON public.reviews;
CREATE POLICY "reviews_delete_own_or_admin"
  ON public.reviews FOR DELETE
  USING (traveller_id = auth.uid() OR public.is_admin());