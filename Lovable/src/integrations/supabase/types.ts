export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string
          booking_notes: string | null
          consultation_id: string | null
          created_at: string
          doctor_id: string
          id: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          appointment_date: string
          booking_notes?: string | null
          consultation_id?: string | null
          created_at?: string
          doctor_id: string
          id?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          appointment_date?: string
          booking_notes?: string | null
          consultation_id?: string | null
          created_at?: string
          doctor_id?: string
          id?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          audio_url: string | null
          consultation_id: string
          created_at: string
          id: string
          message_text: string | null
          message_type: string | null
          sender_type: string
        }
        Insert: {
          audio_url?: string | null
          consultation_id: string
          created_at?: string
          id?: string
          message_text?: string | null
          message_type?: string | null
          sender_type: string
        }
        Update: {
          audio_url?: string | null
          consultation_id?: string
          created_at?: string
          id?: string
          message_text?: string | null
          message_type?: string | null
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      consultations: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          language_used: string | null
          session_summary: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          language_used?: string | null
          session_summary?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          language_used?: string | null
          session_summary?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      diagnoses: {
        Row: {
          ai_diagnosis: string
          confidence_score: number | null
          consultation_id: string
          created_at: string
          id: string
          recommendations: string[]
          report_pdf_url: string | null
          symptoms: string[]
          updated_at: string
          urgency_level: string
        }
        Insert: {
          ai_diagnosis: string
          confidence_score?: number | null
          consultation_id: string
          created_at?: string
          id?: string
          recommendations: string[]
          report_pdf_url?: string | null
          symptoms: string[]
          updated_at?: string
          urgency_level: string
        }
        Update: {
          ai_diagnosis?: string
          confidence_score?: number | null
          consultation_id?: string
          created_at?: string
          id?: string
          recommendations?: string[]
          report_pdf_url?: string | null
          symptoms?: string[]
          updated_at?: string
          urgency_level?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnoses_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          availability_days: string[] | null
          availability_hours: Json | null
          clinic_address: string | null
          clinic_name: string | null
          consultation_fees: number | null
          created_at: string
          email: string | null
          id: string
          is_active: boolean | null
          location_city: string | null
          location_pincode: string | null
          name: string
          phone: string | null
          qualifications: string[] | null
          rating: number | null
          specialization: string
          total_reviews: number | null
          updated_at: string
        }
        Insert: {
          availability_days?: string[] | null
          availability_hours?: Json | null
          clinic_address?: string | null
          clinic_name?: string | null
          consultation_fees?: number | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean | null
          location_city?: string | null
          location_pincode?: string | null
          name: string
          phone?: string | null
          qualifications?: string[] | null
          rating?: number | null
          specialization: string
          total_reviews?: number | null
          updated_at?: string
        }
        Update: {
          availability_days?: string[] | null
          availability_hours?: Json | null
          clinic_address?: string | null
          clinic_name?: string | null
          consultation_fees?: number | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean | null
          location_city?: string | null
          location_pincode?: string | null
          name?: string
          phone?: string | null
          qualifications?: string[] | null
          rating?: number | null
          specialization?: string
          total_reviews?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          full_name: string | null
          id: string
          location_city: string | null
          location_pincode: string | null
          medical_conditions: string[] | null
          phone: string | null
          preferred_language: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          full_name?: string | null
          id?: string
          location_city?: string | null
          location_pincode?: string | null
          medical_conditions?: string[] | null
          phone?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          full_name?: string | null
          id?: string
          location_city?: string | null
          location_pincode?: string | null
          medical_conditions?: string[] | null
          phone?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      red_flags: {
        Row: {
          consultation_id: string
          created_at: string
          detected_symptoms: string[]
          emergency_actions_taken: string[] | null
          emergency_contacts_notified: boolean | null
          flag_type: string
          id: string
        }
        Insert: {
          consultation_id: string
          created_at?: string
          detected_symptoms: string[]
          emergency_actions_taken?: string[] | null
          emergency_contacts_notified?: boolean | null
          flag_type: string
          id?: string
        }
        Update: {
          consultation_id?: string
          created_at?: string
          detected_symptoms?: string[]
          emergency_actions_taken?: string[] | null
          emergency_contacts_notified?: boolean | null
          flag_type?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "red_flags_consultation_id_fkey"
            columns: ["consultation_id"]
            isOneToOne: false
            referencedRelation: "consultations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
