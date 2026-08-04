export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ContentStatus = 'draft' | 'published' | 'archived';
export type ProductCategory = 'akademik' | 'kreatif_lainnya' | 'layanan_umum';
export type FAQCategory = 'akademik' | 'umum';
export type AppRole = 'admin';

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: { user_id: string; role: AppRole; created_at: string };
        Insert: { user_id: string; role?: AppRole; created_at?: string };
        Update: { user_id?: string; role?: AppRole; created_at?: string };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          slug: string;
          title: string;
          category: ProductCategory;
          thumbnail_path: string;
          short_description: string;
          full_description: string;
          featured: boolean;
          price_amount: number;
          negotiable: boolean;
          estimate: string;
          tags: string[];
          features: string[];
          highlight_badges: string[];
          demo_url: string | null;
          status: ContentStatus;
          sort_order: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          category: ProductCategory;
          thumbnail_path: string;
          short_description: string;
          full_description: string;
          featured?: boolean;
          price_amount: number;
          negotiable?: boolean;
          estimate: string;
          tags?: string[];
          features?: string[];
          highlight_badges?: string[];
          demo_url?: string | null;
          status?: ContentStatus;
          sort_order?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['products']['Insert']>;
        Relationships: [];
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          category: FAQCategory;
          status: ContentStatus;
          sort_order: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          question: string;
          answer: string;
          category: FAQCategory;
          status?: ContentStatus;
          sort_order?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['faqs']['Insert']>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          customer_name: string;
          customer_role: string;
          body: string;
          rating: number;
          category: ProductCategory;
          avatar_path: string | null;
          status: ContentStatus;
          sort_order: number;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          customer_role: string;
          body: string;
          rating: number;
          category: ProductCategory;
          avatar_path?: string | null;
          status?: ContentStatus;
          sort_order?: number;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>;
        Relationships: [];
      };
      site_settings: {
        Row: {
          singleton_key: string;
          business_name: string;
          whatsapp_number: string;
          whatsapp_default_message: string;
          site_url: string;
          instagram_url: string | null;
          tiktok_url: string | null;
          seo_title: string;
          seo_description: string;
          logo_path: string | null;
          footer_logo_path: string | null;
          favicon_path: string | null;
          og_image_path: string | null;
          tagline: string;
          footer_description: string;
          business_email: string | null;
          business_hours: string | null;
          announcement_enabled: boolean;
          announcement_text: string | null;
          content_config: Json;
          updated_at: string;
        };
        Insert: {
          singleton_key?: string;
          business_name: string;
          whatsapp_number: string;
          whatsapp_default_message: string;
          site_url: string;
          instagram_url?: string | null;
          tiktok_url?: string | null;
          seo_title: string;
          seo_description: string;
          logo_path?: string | null;
          footer_logo_path?: string | null;
          favicon_path?: string | null;
          og_image_path?: string | null;
          tagline?: string;
          footer_description?: string;
          business_email?: string | null;
          business_hours?: string | null;
          announcement_enabled?: boolean;
          announcement_text?: string | null;
          content_config?: Json;
          updated_at?: string;
        };
        Update: Partial<Database['public']['Tables']['site_settings']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      swap_content_order: {
        Args: { target_collection: string; target_id: string; target_direction: number };
        Returns: boolean;
      };
    };
    Enums: {
      content_status: ContentStatus;
      product_category: ProductCategory;
      faq_category: FAQCategory;
      app_role: AppRole;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type ProductRow = Database['public']['Tables']['products']['Row'];
export type FAQRow = Database['public']['Tables']['faqs']['Row'];
export type TestimonialRow = Database['public']['Tables']['testimonials']['Row'];
export type SiteSettingsRow = Database['public']['Tables']['site_settings']['Row'];
