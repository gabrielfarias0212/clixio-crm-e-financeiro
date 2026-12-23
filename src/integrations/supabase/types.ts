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
      budget_items: {
        Row: {
          budget_id: string
          created_at: string
          description: string | null
          id: string
          quantity: number
          service_name: string
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          budget_id: string
          created_at?: string
          description?: string | null
          id?: string
          quantity?: number
          service_name: string
          subtotal?: number
          unit_price: number
        }
        Update: {
          budget_id?: string
          created_at?: string
          description?: string | null
          id?: string
          quantity?: number
          service_name?: string
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "budget_items_budget_id_fkey"
            columns: ["budget_id"]
            isOneToOne: false
            referencedRelation: "budgets"
            referencedColumns: ["id"]
          },
        ]
      }
      budgets: {
        Row: {
          budget_title: string
          client_email: string | null
          client_name: string
          client_phone: string | null
          created_at: string
          event_date: string | null
          general_notes: string | null
          id: string
          payment_conditions: string | null
          payment_method: string | null
          status: string
          total_amount: number
          updated_at: string
          user_id: string
          validity_days: number
        }
        ComputedFields: never
        Insert: {
          budget_title: string
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          created_at?: string
          event_date?: string | null
          general_notes?: string | null
          id?: string
          payment_conditions?: string | null
          payment_method?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id: string
          validity_days?: number
        }
        Update: {
          budget_title?: string
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          created_at?: string
          event_date?: string | null
          general_notes?: string | null
          id?: string
          payment_conditions?: string | null
          payment_method?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id?: string
          validity_days?: number
        }
        Relationships: []
      }
      business_fixed_expenses: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          description: string
          due_date: number | null
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string | null
          created_at?: string
          description: string
          due_date?: number | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          description?: string
          due_date?: number | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_events: {
        Row: {
          client_id: string | null
          color: string
          created_at: string | null
          date: string
          description: string | null
          end_time: string
          google_event_id: string | null
          id: string
          is_delivered: boolean | null
          is_edited: boolean | null
          start_time: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          color: string
          created_at?: string | null
          date: string
          description?: string | null
          end_time: string
          google_event_id?: string | null
          id?: string
          is_delivered?: boolean | null
          is_edited?: boolean | null
          start_time: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          client_id?: string | null
          color?: string
          created_at?: string | null
          date?: string
          description?: string | null
          end_time?: string
          google_event_id?: string | null
          id?: string
          is_delivered?: boolean | null
          is_edited?: boolean | null
          start_time?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string | null
          crm_stage: string | null
          id: string
          intent: string | null
          phone_number: string
          role: string
          service_type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          crm_stage?: string | null
          id?: string
          intent?: string | null
          phone_number: string
          role: string
          service_type?: string | null
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          crm_stage?: string | null
          id?: string
          intent?: string | null
          phone_number?: string
          role?: string
          service_type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      client_credentials: {
        Row: {
          created_at: string | null
          email: string
          enable_pre_wedding_questionnaire: boolean | null
          full_name: string
          id: string
          password: string
          photographer_id: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          enable_pre_wedding_questionnaire?: boolean | null
          full_name: string
          id?: string
          password: string
          photographer_id?: string | null
          whatsapp?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          enable_pre_wedding_questionnaire?: boolean | null
          full_name?: string
          id?: string
          password?: string
          photographer_id?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_credentials_photographer_id_fkey"
            columns: ["photographer_id"]
            isOneToOne: false
            referencedRelation: "photographers"
            referencedColumns: ["id"]
          },
        ]
      }
      client_messages: {
        Row: {
          client_id: string
          created_at: string
          id: string
          message_text: string
          message_type: string
          sent_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          message_text: string
          message_type: string
          sent_at?: string
          user_id?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          message_text?: string
          message_type?: string
          sent_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_messages_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          address: string | null
          created_at: string | null
          description: string | null
          email: string | null
          id: string
          logo_url: string | null
          name: string
          phone: string | null
          segment: string | null
          social_media: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name: string
          phone?: string | null
          segment?: string | null
          social_media?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          phone?: string | null
          segment?: string | null
          social_media?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      company_settings: {
        Row: {
          annual_revenue_goal: number | null
          city: string | null
          cnpj: string | null
          company_name: string | null
          created_at: string | null
          deadline_album: number | null
          deadline_digital_delivery: number | null
          deadline_editing: number | null
          deadline_physical_delivery: number | null
          deadline_pre_wedding: number | null
          email: string | null
          id: string
          monthly_events_goal: number | null
          monthly_revenue_goal: number | null
          phone: string | null
          pre_wedding_reminder_days: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annual_revenue_goal?: number | null
          city?: string | null
          cnpj?: string | null
          company_name?: string | null
          created_at?: string | null
          deadline_album?: number | null
          deadline_digital_delivery?: number | null
          deadline_editing?: number | null
          deadline_physical_delivery?: number | null
          deadline_pre_wedding?: number | null
          email?: string | null
          id?: string
          monthly_events_goal?: number | null
          monthly_revenue_goal?: number | null
          phone?: string | null
          pre_wedding_reminder_days?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          annual_revenue_goal?: number | null
          city?: string | null
          cnpj?: string | null
          company_name?: string | null
          created_at?: string | null
          deadline_album?: number | null
          deadline_digital_delivery?: number | null
          deadline_editing?: number | null
          deadline_physical_delivery?: number | null
          deadline_pre_wedding?: number | null
          email?: string | null
          id?: string
          monthly_events_goal?: number | null
          monthly_revenue_goal?: number | null
          phone?: string | null
          pre_wedding_reminder_days?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      contract_form_submissions: {
        Row: {
          accepts_terms: boolean
          access_token: string
          allows_portfolio_usage: boolean | null
          bride_cpf: string
          bride_id: string
          bride_name: string
          ceremonial_team: string | null
          client_id: string | null
          complete_address: string
          contact_email: string
          contact_phone: string
          contracted_package: string
          created_at: string | null
          event_address: string
          event_date: string
          event_location: string
          event_time: string
          final_payment_date: string | null
          form_status: string | null
          groom_name: string
          has_exclusivity: boolean | null
          id: string
          installments_info: string | null
          observations: string | null
          payment_method: string
          total_value: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_terms: boolean
          access_token: string
          allows_portfolio_usage?: boolean | null
          bride_cpf: string
          bride_id: string
          bride_name: string
          ceremonial_team?: string | null
          client_id?: string | null
          complete_address: string
          contact_email: string
          contact_phone: string
          contracted_package: string
          created_at?: string | null
          event_address: string
          event_date: string
          event_location: string
          event_time: string
          final_payment_date?: string | null
          form_status?: string | null
          groom_name: string
          has_exclusivity?: boolean | null
          id?: string
          installments_info?: string | null
          observations?: string | null
          payment_method: string
          total_value: number
          updated_at?: string | null
        }
        Update: {
          accepts_terms?: boolean
          access_token?: string
          allows_portfolio_usage?: boolean | null
          bride_cpf?: string
          bride_id?: string
          bride_name?: string
          ceremonial_team?: string | null
          client_id?: string | null
          complete_address?: string
          contact_email?: string
          contact_phone?: string
          contracted_package?: string
          created_at?: string | null
          event_address?: string
          event_date?: string
          event_location?: string
          event_time?: string
          final_payment_date?: string | null
          form_status?: string | null
          groom_name?: string
          has_exclusivity?: boolean | null
          id?: string
          installments_info?: string | null
          observations?: string | null
          payment_method?: string
          total_value?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_form_submissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_default: boolean | null
          name: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          amount: number | null
          bride_rg: string | null
          cidade_evento: string
          client_id: string | null
          contract_content: string | null
          contract_type: string | null
          contractor_address: string | null
          contractor_city: string | null
          contractor_email: string | null
          contractor_name: string | null
          contractor_phone: string | null
          couple_names: string | null
          cpf_noiva: string
          cpf_noivo: string
          created_at: string | null
          data_evento: string
          description: string | null
          email_contato: string
          endereco: string
          event_address: string | null
          event_city: string | null
          groom_rg: string | null
          guest_count: number | null
          horario_cerimonia: string
          id: string
          included_items: string | null
          local_cerimonia: string
          nome_noiva: string
          nome_noivo: string
          package_id: string | null
          package_name: string | null
          payment_method: string | null
          pdf_url: string | null
          photographer_id: string | null
          qtd_convidados: number
          rg_noiva: string
          rg_noivo: string
          session_id: string | null
          signed_date: string | null
          status: string | null
          telefone_contato: string
          template_id: string | null
          terms_and_conditions: string | null
          title: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          bride_rg?: string | null
          cidade_evento: string
          client_id?: string | null
          contract_content?: string | null
          contract_type?: string | null
          contractor_address?: string | null
          contractor_city?: string | null
          contractor_email?: string | null
          contractor_name?: string | null
          contractor_phone?: string | null
          couple_names?: string | null
          cpf_noiva: string
          cpf_noivo: string
          created_at?: string | null
          data_evento: string
          description?: string | null
          email_contato: string
          endereco: string
          event_address?: string | null
          event_city?: string | null
          groom_rg?: string | null
          guest_count?: number | null
          horario_cerimonia: string
          id?: string
          included_items?: string | null
          local_cerimonia: string
          nome_noiva: string
          nome_noivo: string
          package_id?: string | null
          package_name?: string | null
          payment_method?: string | null
          pdf_url?: string | null
          photographer_id?: string | null
          qtd_convidados: number
          rg_noiva: string
          rg_noivo: string
          session_id?: string | null
          signed_date?: string | null
          status?: string | null
          telefone_contato: string
          template_id?: string | null
          terms_and_conditions?: string | null
          title?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number | null
          bride_rg?: string | null
          cidade_evento?: string
          client_id?: string | null
          contract_content?: string | null
          contract_type?: string | null
          contractor_address?: string | null
          contractor_city?: string | null
          contractor_email?: string | null
          contractor_name?: string | null
          contractor_phone?: string | null
          couple_names?: string | null
          cpf_noiva?: string
          cpf_noivo?: string
          created_at?: string | null
          data_evento?: string
          description?: string | null
          email_contato?: string
          endereco?: string
          event_address?: string | null
          event_city?: string | null
          groom_rg?: string | null
          guest_count?: number | null
          horario_cerimonia?: string
          id?: string
          included_items?: string | null
          local_cerimonia?: string
          nome_noiva?: string
          nome_noivo?: string
          package_id?: string | null
          package_name?: string | null
          payment_method?: string | null
          pdf_url?: string | null
          photographer_id?: string | null
          qtd_convidados?: number
          rg_noiva?: string
          rg_noivo?: string
          session_id?: string | null
          signed_date?: string | null
          status?: string | null
          telefone_contato?: string
          template_id?: string | null
          terms_and_conditions?: string | null
          title?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_photographer_id_fkey"
            columns: ["photographer_id"]
            isOneToOne: false
            referencedRelation: "photographers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_activities: {
        Row: {
          client_id: string
          created_at: string | null
          description: string
          id: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          description: string
          id?: string
          type?: string
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string | null
          description?: string
          id?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_activities_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_followups: {
        Row: {
          client_id: string
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          description: string | null
          id: string
          scheduled_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          scheduled_date: string
          user_id: string
        }
        Update: {
          client_id?: string
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          scheduled_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_followups_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_tasks: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          text: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          text: string
          user_id?: string | null
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          text?: string
          user_id?: string | null
        }
        Relationships: []
      }
      event_categories: {
        Row: {
          created_at: string | null
          id: string
          is_default: boolean | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      fin_categorias: {
        Row: {
          created_at: string
          grupo: string
          id: string
          nome: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grupo: string
          id?: string
          nome: string
          user_id?: string
        }
        Update: {
          created_at?: string
          grupo?: string
          id?: string
          nome?: string
          user_id?: string
        }
        Relationships: []
      }
      fin_faturas: {
        Row: {
          competencia: string
          created_at: string
          fonte_id: string
          id: string
          pagamento_lancamento_id: string | null
          pago_em: string | null
          status: string
          user_id: string
          valor_pago: number | null
          valor_total: number
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          competencia: string
          created_at?: string
          fonte_id: string
          id?: string
          pagamento_lancamento_id?: string | null
          pago_em?: string | null
          status?: string
          user_id?: string
          valor_pago?: number | null
          valor_total?: number
          vencimento?: string | null
        }
        Update: {
          competencia?: string
          created_at?: string
          fonte_id?: string
          id?: string
          pagamento_lancamento_id?: string | null
          pago_em?: string | null
          status?: string
          user_id?: string
          valor_pago?: number | null
          valor_total?: number
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fin_faturas_fonte_id_fkey"
            columns: ["fonte_id"]
            isOneToOne: false
            referencedRelation: "fin_fontes"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_fontes: {
        Row: {
          ativa: boolean
          banco: string
          conta_pagamento_id: string | null
          created_at: string
          dia_fechamento: number | null
          dia_vencimento: number | null
          id: string
          nome: string
          pagador: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativa?: boolean
          banco: string
          conta_pagamento_id?: string | null
          created_at?: string
          dia_fechamento?: number | null
          dia_vencimento?: number | null
          id?: string
          nome: string
          pagador: string
          tipo: string
          user_id?: string
        }
        Update: {
          ativa?: boolean
          banco?: string
          conta_pagamento_id?: string | null
          created_at?: string
          dia_fechamento?: number | null
          dia_vencimento?: number | null
          id?: string
          nome?: string
          pagador?: string
          tipo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_fontes_conta_pagamento_id_fkey"
            columns: ["conta_pagamento_id"]
            isOneToOne: false
            referencedRelation: "fin_fontes"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_importacoes: {
        Row: {
          created_at: string
          enviado_ia: boolean
          fonte_id: string
          formato: string | null
          id: string
          layout_fingerprint: string | null
          nome_arquivo: string | null
          qtd_linhas: number | null
          total_declarado: number | null
          total_lido: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enviado_ia?: boolean
          fonte_id: string
          formato?: string | null
          id?: string
          layout_fingerprint?: string | null
          nome_arquivo?: string | null
          qtd_linhas?: number | null
          total_declarado?: number | null
          total_lido?: number | null
          user_id?: string
        }
        Update: {
          created_at?: string
          enviado_ia?: boolean
          fonte_id?: string
          formato?: string | null
          id?: string
          layout_fingerprint?: string | null
          nome_arquivo?: string | null
          qtd_linhas?: number | null
          total_declarado?: number | null
          total_lido?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_importacoes_fonte_id_fkey"
            columns: ["fonte_id"]
            isOneToOne: false
            referencedRelation: "fin_fontes"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_lancamentos: {
        Row: {
          apelido: string | null
          categoria_id: string | null
          clixio_match_score: number | null
          clixio_match_status: string | null
          clixio_transaction_id: string | null
          conciliado: boolean
          created_at: string
          data: string
          descricao: string
          descricao_original: string | null
          fatura_id: string | null
          fonte_id: string
          grupo_parcela: string | null
          hash_dedupe: string | null
          id: string
          importacao_id: string | null
          obs: string | null
          pagador: string
          par_id: string | null
          parcela_atual: number | null
          parcela_total: number | null
          pertence_a: string
          status: string
          tipo: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          apelido?: string | null
          categoria_id?: string | null
          clixio_match_score?: number | null
          clixio_match_status?: string | null
          clixio_transaction_id?: string | null
          conciliado?: boolean
          created_at?: string
          data: string
          descricao: string
          descricao_original?: string | null
          fatura_id?: string | null
          fonte_id: string
          grupo_parcela?: string | null
          hash_dedupe?: string | null
          id?: string
          importacao_id?: string | null
          obs?: string | null
          pagador: string
          par_id?: string | null
          parcela_atual?: number | null
          parcela_total?: number | null
          pertence_a: string
          status?: string
          tipo: string
          user_id?: string
          valor: number
        }
        Update: {
          apelido?: string | null
          categoria_id?: string | null
          clixio_match_score?: number | null
          clixio_match_status?: string | null
          clixio_transaction_id?: string | null
          conciliado?: boolean
          created_at?: string
          data?: string
          descricao?: string
          descricao_original?: string | null
          fatura_id?: string | null
          fonte_id?: string
          grupo_parcela?: string | null
          hash_dedupe?: string | null
          id?: string
          importacao_id?: string | null
          obs?: string | null
          pagador?: string
          par_id?: string | null
          parcela_atual?: number | null
          parcela_total?: number | null
          pertence_a?: string
          status?: string
          tipo?: string
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_lancamentos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_fatura_id_fkey"
            columns: ["fatura_id"]
            isOneToOne: false
            referencedRelation: "fin_faturas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_fonte_id_fkey"
            columns: ["fonte_id"]
            isOneToOne: false
            referencedRelation: "fin_fontes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fin_lancamentos_importacao_id_fkey"
            columns: ["importacao_id"]
            isOneToOne: false
            referencedRelation: "fin_importacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_reembolsos: {
        Row: {
          created_at: string
          id: string
          lancamento_id: string
          quitado_em: string | null
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lancamento_id: string
          quitado_em?: string | null
          user_id?: string
          valor: number
        }
        Update: {
          created_at?: string
          id?: string
          lancamento_id?: string
          quitado_em?: string | null
          user_id?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "fin_reembolsos_lancamento_id_fkey"
            columns: ["lancamento_id"]
            isOneToOne: false
            referencedRelation: "fin_lancamentos"
            referencedColumns: ["id"]
          },
        ]
      }
      fin_regras: {
        Row: {
          categoria_id: string | null
          created_at: string
          id: string
          padrao: string
          pertence_a: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          categoria_id?: string | null
          created_at?: string
          id?: string
          padrao: string
          pertence_a?: string | null
          user_id?: string
        }
        Update: {
          categoria_id?: string | null
          created_at?: string
          id?: string
          padrao?: string
          pertence_a?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fin_regras_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "fin_categorias"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_alerts: {
        Row: {
          alert_type: string
          created_at: string
          description: string
          id: string
          is_active: boolean
          severity: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          description: string
          id?: string
          is_active?: boolean
          severity?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          severity?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      financial_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          photographer_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          photographer_id: string
          type: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          photographer_id?: string
          type?: string
        }
        Relationships: []
      }
      financial_settings: {
        Row: {
          created_at: string
          id: string
          monthly_goal: number
          prolabore_percentage: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          monthly_goal?: number
          prolabore_percentage?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          monthly_goal?: number
          prolabore_percentage?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      form_instances: {
        Row: {
          client_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          questions: NonNullable<Json>
          sent_at: string | null
          status: string
          submitted_at: string | null
          template_id: string | null
          title: string
          token: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          questions?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          submitted_at?: string | null
          template_id?: string | null
          title: string
          token?: string
          user_id?: string | null
        }
        Update: {
          client_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          questions?: NonNullable<Json>
          sent_at?: string | null
          status?: string
          submitted_at?: string | null
          template_id?: string | null
          title?: string
          token?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_instances_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      form_responses: {
        Row: {
          answers: NonNullable<Json>
          id: string
          instance_id: string | null
          ip_address: string | null
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          id?: string
          instance_id?: string | null
          ip_address?: string | null
          submitted_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          id?: string
          instance_id?: string | null
          ip_address?: string | null
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "form_responses_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: false
            referencedRelation: "form_instances"
            referencedColumns: ["id"]
          },
        ]
      }
      form_submissions: {
        Row: {
          answers: Json | null
          client_id: string | null
          created_at: string | null
          id: string
          submitted_at: string | null
          template_id: string
          token: string
          user_id: string
          viewed: boolean | null
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          client_id?: string | null
          created_at?: string | null
          id?: string
          submitted_at?: string | null
          template_id: string
          token?: string
          user_id: string
          viewed?: boolean | null
        }
        Update: {
          answers?: Json | null
          client_id?: string | null
          created_at?: string | null
          id?: string
          submitted_at?: string | null
          template_id?: string
          token?: string
          user_id?: string
          viewed?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "form_submissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      form_templates: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          is_default: boolean
          questions: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          questions?: NonNullable<Json>
          title: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          questions?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          stage: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          stage?: string
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          stage?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      package_categories: {
        Row: {
          created_at: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      package_costs: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          description: string
          id: string
          package_id: string
          supplier: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string | null
          description: string
          id?: string
          package_id: string
          supplier?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          description?: string
          id?: string
          package_id?: string
          supplier?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_costs_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "service_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      packages: {
        Row: {
          created_at: string | null
          description: string
          id: string
          name: string
          price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description: string
          id?: string
          name: string
          price: number
        }
        Update: {
          created_at?: string | null
          description?: string
          id?: string
          name?: string
          price?: number
        }
        Relationships: []
      }
      paused_contacts: {
        Row: {
          paused_until: string
          phone: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          paused_until: string
          phone: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          paused_until?: string
          phone?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      personal_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      personal_fixed_expenses: {
        Row: {
          amount: number
          created_at: string
          description: string
          due_date: number | null
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description: string
          due_date?: number | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string
          due_date?: number | null
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      personal_transactions: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          date: string
          description: string
          id: string
          pro_labore_week_key: string | null
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string | null
          created_at?: string
          date?: string
          description: string
          id?: string
          pro_labore_week_key?: string | null
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          date?: string
          description?: string
          id?: string
          pro_labore_week_key?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      photographer_profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          bio: string | null
          cnpj: string | null
          company_name: string | null
          created_at: string | null
          email: string | null
          id: string
          name: string | null
          phone: string | null
          pix_key: string | null
          updated_at: string | null
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          cnpj?: string | null
          company_name?: string | null
          created_at?: string | null
          email?: string | null
          id: string
          name?: string | null
          phone?: string | null
          pix_key?: string | null
          updated_at?: string | null
          user_id: string
          website?: string | null
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          cnpj?: string | null
          company_name?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          pix_key?: string | null
          updated_at?: string | null
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      photographers: {
        Row: {
          address: string | null
          cnpj: string | null
          company_name: string
          created_at: string | null
          email: string
          enable_pre_wedding_questionnaire: boolean | null
          full_name: string
          id: string
          password: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          cnpj?: string | null
          company_name: string
          created_at?: string | null
          email: string
          enable_pre_wedding_questionnaire?: boolean | null
          full_name: string
          id?: string
          password: string
          phone?: string | null
        }
        Update: {
          address?: string | null
          cnpj?: string | null
          company_name?: string
          created_at?: string | null
          email?: string
          enable_pre_wedding_questionnaire?: boolean | null
          full_name?: string
          id?: string
          password?: string
          phone?: string | null
        }
        Relationships: []
      }
      pro_labore_config: {
        Row: {
          base_calculo: string
          created_at: string
          id: string
          percentual: number
          tipo_calculo: Database["public"]["Enums"]["calculation_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          base_calculo?: string
          created_at?: string
          id?: string
          percentual: number
          tipo_calculo?: Database["public"]["Enums"]["calculation_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          base_calculo?: string
          created_at?: string
          id?: string
          percentual?: number
          tipo_calculo?: Database["public"]["Enums"]["calculation_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pro_labore_registros: {
        Row: {
          created_at: string
          data: string
          id: string
          observacao: string | null
          periodo_referencia: string
          tipo_calculo: Database["public"]["Enums"]["calculation_type"]
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          periodo_referencia: string
          tipo_calculo: Database["public"]["Enums"]["calculation_type"]
          user_id: string
          valor: number
        }
        Update: {
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          periodo_referencia?: string
          tipo_calculo?: Database["public"]["Enums"]["calculation_type"]
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      product_payments: {
        Row: {
          amount: number
          created_at: string
          due_date: string
          id: string
          notes: string | null
          payment_date: string | null
          product_sale_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          due_date: string
          id?: string
          notes?: string | null
          payment_date?: string | null
          product_sale_id: string
          status?: string
        }
        Update: {
          amount?: number
          created_at?: string
          due_date?: string
          id?: string
          notes?: string | null
          payment_date?: string | null
          product_sale_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_payments_product_sale_id_fkey"
            columns: ["product_sale_id"]
            isOneToOne: false
            referencedRelation: "product_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      product_sales: {
        Row: {
          client_id: string | null
          created_at: string
          delivery_date: string | null
          description: string | null
          id: string
          notes: string | null
          order_status: string
          payment_method: string
          payment_status: string
          product_name: string
          product_type: string
          quantity: number
          total_amount: number
          unit_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          delivery_date?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          order_status?: string
          payment_method: string
          payment_status?: string
          product_name: string
          product_type?: string
          quantity?: number
          total_amount: number
          unit_price: number
          updated_at?: string
          user_id: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          delivery_date?: string | null
          description?: string | null
          id?: string
          notes?: string | null
          order_status?: string
          payment_method?: string
          payment_status?: string
          product_name?: string
          product_type?: string
          quantity?: number
          total_amount?: number
          unit_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_sales_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          business_name: string | null
          company_id: string | null
          created_at: string | null
          full_name: string | null
          id: string
          name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          business_name?: string | null
          company_id?: string | null
          created_at?: string | null
          full_name?: string | null
          id: string
          name?: string | null
          updated_at?: string | null
        }
        Update: {
          business_name?: string | null
          company_id?: string | null
          created_at?: string | null
          full_name?: string | null
          id?: string
          name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      project_cost_templates: {
        Row: {
          active: boolean | null
          amount: number
          category: string
          condition: string
          created_at: string | null
          description: string
          id: string
          supplier: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          amount: number
          category: string
          condition?: string
          created_at?: string | null
          description: string
          id?: string
          supplier?: string | null
          user_id: string
        }
        Update: {
          active?: boolean | null
          amount?: number
          category?: string
          condition?: string
          created_at?: string | null
          description?: string
          id?: string
          supplier?: string | null
          user_id?: string
        }
        Relationships: []
      }
      project_costs: {
        Row: {
          amount: number
          category: string
          client_id: string
          created_at: string | null
          date: string
          description: string
          id: string
          supplier: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category: string
          client_id: string
          created_at?: string | null
          date?: string
          description: string
          id?: string
          supplier?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          client_id?: string
          created_at?: string | null
          date?: string
          description?: string
          id?: string
          supplier?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_costs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          client_name: string
          cover_image: string | null
          created_at: string | null
          date: string
          delivery_deadline: string | null
          editing_status: string | null
          id: string
          location: string
          notes: Json | null
          package: string | null
          pre_wedding_date: string | null
          status: string
          time: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          cover_image?: string | null
          created_at?: string | null
          date: string
          delivery_deadline?: string | null
          editing_status?: string | null
          id?: string
          location: string
          notes?: Json | null
          package?: string | null
          pre_wedding_date?: string | null
          status: string
          time: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          client_name?: string
          cover_image?: string | null
          created_at?: string | null
          date?: string
          delivery_deadline?: string | null
          editing_status?: string | null
          id?: string
          location?: string
          notes?: Json | null
          package?: string | null
          pre_wedding_date?: string | null
          status?: string
          time?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      proofing_galleries: {
        Row: {
          client_id: string | null
          cover_photo_path: string | null
          created_at: string | null
          deadline: string | null
          email_acesso: string | null
          extras_pago: boolean | null
          finalized_at: string | null
          id: string
          limite_incluso: number
          permite_download: boolean
          permite_extras: boolean
          preco_foto_extra: number | null
          senha_acesso: string | null
          status: string
          tipo: string
          titulo: string | null
          updated_at: string | null
          user_id: string | null
          valor_extras: number | null
          watermark_enabled: boolean
          watermark_text: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          cover_photo_path?: string | null
          created_at?: string | null
          deadline?: string | null
          email_acesso?: string | null
          extras_pago?: boolean | null
          finalized_at?: string | null
          id?: string
          limite_incluso?: number
          permite_download?: boolean
          permite_extras?: boolean
          preco_foto_extra?: number | null
          senha_acesso?: string | null
          status?: string
          tipo?: string
          titulo?: string | null
          updated_at?: string | null
          user_id?: string | null
          valor_extras?: number | null
          watermark_enabled?: boolean
          watermark_text?: string
        }
        Update: {
          client_id?: string | null
          cover_photo_path?: string | null
          created_at?: string | null
          deadline?: string | null
          email_acesso?: string | null
          extras_pago?: boolean | null
          finalized_at?: string | null
          id?: string
          limite_incluso?: number
          permite_download?: boolean
          permite_extras?: boolean
          preco_foto_extra?: number | null
          senha_acesso?: string | null
          status?: string
          tipo?: string
          titulo?: string | null
          updated_at?: string | null
          user_id?: string | null
          valor_extras?: number | null
          watermark_enabled?: boolean
          watermark_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "proofing_galleries_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      proofing_photos: {
        Row: {
          created_at: string | null
          gallery_id: string
          id: string
          nome_arquivo: string
          selecionada: boolean
          storage_path: string | null
          thumbnail_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          gallery_id: string
          id?: string
          nome_arquivo: string
          selecionada?: boolean
          storage_path?: string | null
          thumbnail_path?: string | null
        }
        Update: {
          created_at?: string | null
          gallery_id?: string
          id?: string
          nome_arquivo?: string
          selecionada?: boolean
          storage_path?: string | null
          thumbnail_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "proofing_photos_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "proofing_galleries"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_follow_ups: {
        Row: {
          contact_name: string | null
          created_at: string
          followup_1_sent_at: string | null
          followup_2_sent_at: string | null
          id: string
          phone: string
          proposal_sent_at: string
          remote_jid: string
          service_type: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          contact_name?: string | null
          created_at?: string
          followup_1_sent_at?: string | null
          followup_2_sent_at?: string | null
          id?: string
          phone: string
          proposal_sent_at?: string
          remote_jid: string
          service_type?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          contact_name?: string | null
          created_at?: string
          followup_1_sent_at?: string | null
          followup_2_sent_at?: string | null
          id?: string
          phone?: string
          proposal_sent_at?: string
          remote_jid?: string
          service_type?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      service_packages: {
        Row: {
          active: boolean | null
          category_id: string | null
          created_at: string | null
          description: string | null
          id: string
          name: string
          price: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          price?: number
          user_id: string
        }
        Update: {
          active?: boolean | null
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          price?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_packages_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "package_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      sessions: {
        Row: {
          client_id: string | null
          created_at: string | null
          date: string
          end_time: string
          id: string
          location: string | null
          notes: string | null
          start_time: string
          status: string
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string | null
          date: string
          end_time: string
          id?: string
          location?: string | null
          notes?: string | null
          start_time: string
          status: string
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          client_id?: string | null
          created_at?: string | null
          date?: string
          end_time?: string
          id?: string
          location?: string | null
          notes?: string | null
          start_time?: string
          status?: string
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suppliers: {
        Row: {
          address: string
          category: string
          city: string
          created_at: string | null
          email: string
          id: string
          name: string
          phone: string
          state: string
          status: string
          updated_at: string | null
          user_id: string
          zip: string
        }
        ComputedFields: never
        Insert: {
          address: string
          category: string
          city: string
          created_at?: string | null
          email: string
          id?: string
          name: string
          phone: string
          state: string
          status: string
          updated_at?: string | null
          user_id: string
          zip: string
        }
        Update: {
          address?: string
          category?: string
          city?: string
          created_at?: string | null
          email?: string
          id?: string
          name?: string
          phone?: string
          state?: string
          status?: string
          updated_at?: string | null
          user_id?: string
          zip?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          company: Json | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: Json | null
          created_at?: string
          email?: string | null
          id: string
          name?: string | null
          updated_at?: string
        }
        Update: {
          company?: Json | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      wedding_clients: {
        Row: {
          ai_paused_until: string | null
          album_approved_delivered: boolean | null
          album_client_approved: boolean | null
          album_client_chose: boolean | null
          album_designed: boolean | null
          album_diagrammed: boolean | null
          album_link_sent: boolean | null
          album_ordered: boolean | null
          backup_completed: boolean | null
          backup_done: boolean | null
          box_delivered: boolean | null
          contract_link: string | null
          contract_value: number | null
          couple_name: string | null
          created_at: string | null
          curadoria_done: boolean | null
          curation_completed: boolean | null
          delivery_link: string | null
          down_payment: number | null
          edicao_base_done: boolean | null
          email: string | null
          event_category: string | null
          event_location: string | null
          follow_up_at: string | null
          has_album: boolean | null
          has_pre_wedding: boolean | null
          id: string
          in_editing: boolean | null
          lead_source: string | null
          link_ready: boolean | null
          link_sent: boolean | null
          name: string
          next_action: string | null
          notes: string | null
          package_id: string | null
          phone: string | null
          portal_cover_url: string | null
          portal_deadline: string | null
          portal_enabled: boolean | null
          portal_message: string | null
          portal_token: string | null
          pre_wedding_completed: boolean | null
          pre_wedding_date: string | null
          pre_wedding_delivered: boolean | null
          pre_wedding_delivery_link: string | null
          pre_wedding_end_time: string | null
          pre_wedding_scheduled: boolean | null
          pre_wedding_start_time: string | null
          previas_sent: boolean | null
          sales_funnel_stage: string | null
          sem_entrega_fisica: boolean
          status: string | null
          storage_location: string | null
          updated_at: string | null
          user_id: string | null
          wedding_date: string | null
          wedding_end_time: string | null
          wedding_photographed: boolean | null
          wedding_start_time: string | null
          whatsapp_messages_processed: number | null
          workflow_stage:
            | Database["public"]["Enums"]["workflow_stage_enum"]
            | null
        }
        ComputedFields: never
        Insert: {
          ai_paused_until?: string | null
          album_approved_delivered?: boolean | null
          album_client_approved?: boolean | null
          album_client_chose?: boolean | null
          album_designed?: boolean | null
          album_diagrammed?: boolean | null
          album_link_sent?: boolean | null
          album_ordered?: boolean | null
          backup_completed?: boolean | null
          backup_done?: boolean | null
          box_delivered?: boolean | null
          contract_link?: string | null
          contract_value?: number | null
          couple_name?: string | null
          created_at?: string | null
          curadoria_done?: boolean | null
          curation_completed?: boolean | null
          delivery_link?: string | null
          down_payment?: number | null
          edicao_base_done?: boolean | null
          email?: string | null
          event_category?: string | null
          event_location?: string | null
          follow_up_at?: string | null
          has_album?: boolean | null
          has_pre_wedding?: boolean | null
          id?: string
          in_editing?: boolean | null
          lead_source?: string | null
          link_ready?: boolean | null
          link_sent?: boolean | null
          name: string
          next_action?: string | null
          notes?: string | null
          package_id?: string | null
          phone?: string | null
          portal_cover_url?: string | null
          portal_deadline?: string | null
          portal_enabled?: boolean | null
          portal_message?: string | null
          portal_token?: string | null
          pre_wedding_completed?: boolean | null
          pre_wedding_date?: string | null
          pre_wedding_delivered?: boolean | null
          pre_wedding_delivery_link?: string | null
          pre_wedding_end_time?: string | null
          pre_wedding_scheduled?: boolean | null
          pre_wedding_start_time?: string | null
          previas_sent?: boolean | null
          sales_funnel_stage?: string | null
          sem_entrega_fisica?: boolean
          status?: string | null
          storage_location?: string | null
          updated_at?: string | null
          user_id?: string | null
          wedding_date?: string | null
          wedding_end_time?: string | null
          wedding_photographed?: boolean | null
          wedding_start_time?: string | null
          whatsapp_messages_processed?: number | null
          workflow_stage?:
            | Database["public"]["Enums"]["workflow_stage_enum"]
            | null
        }
        Update: {
          ai_paused_until?: string | null
          album_approved_delivered?: boolean | null
          album_client_approved?: boolean | null
          album_client_chose?: boolean | null
          album_designed?: boolean | null
          album_diagrammed?: boolean | null
          album_link_sent?: boolean | null
          album_ordered?: boolean | null
          backup_completed?: boolean | null
          backup_done?: boolean | null
          box_delivered?: boolean | null
          contract_link?: string | null
          contract_value?: number | null
          couple_name?: string | null
          created_at?: string | null
          curadoria_done?: boolean | null
          curation_completed?: boolean | null
          delivery_link?: string | null
          down_payment?: number | null
          edicao_base_done?: boolean | null
          email?: string | null
          event_category?: string | null
          event_location?: string | null
          follow_up_at?: string | null
          has_album?: boolean | null
          has_pre_wedding?: boolean | null
          id?: string
          in_editing?: boolean | null
          lead_source?: string | null
          link_ready?: boolean | null
          link_sent?: boolean | null
          name?: string
          next_action?: string | null
          notes?: string | null
          package_id?: string | null
          phone?: string | null
          portal_cover_url?: string | null
          portal_deadline?: string | null
          portal_enabled?: boolean | null
          portal_message?: string | null
          portal_token?: string | null
          pre_wedding_completed?: boolean | null
          pre_wedding_date?: string | null
          pre_wedding_delivered?: boolean | null
          pre_wedding_delivery_link?: string | null
          pre_wedding_end_time?: string | null
          pre_wedding_scheduled?: boolean | null
          pre_wedding_start_time?: string | null
          previas_sent?: boolean | null
          sales_funnel_stage?: string | null
          sem_entrega_fisica?: boolean
          status?: string | null
          storage_location?: string | null
          updated_at?: string | null
          user_id?: string | null
          wedding_date?: string | null
          wedding_end_time?: string | null
          wedding_photographed?: boolean | null
          wedding_start_time?: string | null
          whatsapp_messages_processed?: number | null
          workflow_stage?:
            | Database["public"]["Enums"]["workflow_stage_enum"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "wedding_clients_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "service_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      wedding_payments: {
        Row: {
          amount: number
          client_id: string
          created_at: string | null
          date: string
          due_date: string | null
          id: string
          notes: string | null
          payment_status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_id: string
          created_at?: string | null
          date: string
          due_date?: string | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string | null
          date?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          payment_status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wedding_payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      wedding_transactions: {
        Row: {
          amount: number
          category: string
          client_id: string | null
          created_at: string | null
          date: string
          description: string
          id: string
          payment_id: string | null
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          client_id?: string | null
          created_at?: string | null
          date: string
          description: string
          id?: string
          payment_id?: string | null
          type: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          category?: string
          client_id?: string | null
          created_at?: string | null
          date?: string
          description?: string
          id?: string
          payment_id?: string | null
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wedding_transactions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "wedding_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wedding_transactions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "wedding_payments"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_contract_form_for_client: {
        Args: { client_id_param: string }
        Returns: string
      }
      create_proofing_gallery: {
        Args: {
          p_client_id: string
          p_deadline: string
          p_email: string
          p_limite: number
          p_permite_extras: boolean
          p_preco_extra: number
          p_senha: string
          p_tipo: string
          p_titulo: string
          p_watermark: boolean
        }
        Returns: {
          client_id: string | null
          cover_photo_path: string | null
          created_at: string | null
          deadline: string | null
          email_acesso: string | null
          extras_pago: boolean | null
          finalized_at: string | null
          id: string
          limite_incluso: number
          permite_download: boolean
          permite_extras: boolean
          preco_foto_extra: number | null
          senha_acesso: string | null
          status: string
          tipo: string
          titulo: string | null
          updated_at: string | null
          user_id: string | null
          valor_extras: number | null
          watermark_enabled: boolean
          watermark_text: string
        }
        SetofOptions: {
          from: "*"
          to: "proofing_galleries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_proofing_gallery_v2:
        | {
            Args: {
              p_client_id: string
              p_deadline: string
              p_email: string
              p_limite: number
              p_permite_extras: boolean
              p_preco_extra: number
              p_senha: string
              p_tipo: string
              p_titulo: string
              p_watermark: boolean
            }
            Returns: {
              client_id: string | null
              cover_photo_path: string | null
              created_at: string | null
              deadline: string | null
              email_acesso: string | null
              extras_pago: boolean | null
              finalized_at: string | null
              id: string
              limite_incluso: number
              permite_download: boolean
              permite_extras: boolean
              preco_foto_extra: number | null
              senha_acesso: string | null
              status: string
              tipo: string
              titulo: string | null
              updated_at: string | null
              user_id: string | null
              valor_extras: number | null
              watermark_enabled: boolean
              watermark_text: string
            }
            SetofOptions: {
              from: "*"
              to: "proofing_galleries"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: {
              p_client_id: string
              p_deadline: string
              p_email: string
              p_limite: number
              p_permite_download?: boolean
              p_permite_extras: boolean
              p_preco_extra: number
              p_senha: string
              p_tipo: string
              p_titulo: string
              p_watermark: boolean
              p_watermark_text?: string
            }
            Returns: {
              client_id: string | null
              cover_photo_path: string | null
              created_at: string | null
              deadline: string | null
              email_acesso: string | null
              extras_pago: boolean | null
              finalized_at: string | null
              id: string
              limite_incluso: number
              permite_download: boolean
              permite_extras: boolean
              preco_foto_extra: number | null
              senha_acesso: string | null
              status: string
              tipo: string
              titulo: string | null
              updated_at: string | null
              user_id: string | null
              valor_extras: number | null
              watermark_enabled: boolean
              watermark_text: string
            }
            SetofOptions: {
              from: "*"
              to: "proofing_galleries"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      find_client_by_phone: {
        Args: { p_phone: string; p_user_id: string }
        Returns: {
          couple_name: string
          event_location: string
          id: string
          name: string
          sales_funnel_stage: string
          status: string
          wedding_date: string
        }[]
      }
      generate_unique_token: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_form_instance_by_token: {
        Args: { p_token: string }
        Returns: {
          client_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          questions: NonNullable<Json>
          sent_at: string | null
          status: string
          submitted_at: string | null
          template_id: string | null
          title: string
          token: string
          user_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "form_instances"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      submit_form_response_by_token: {
        Args: { p_answers: Json; p_token: string }
        Returns: undefined
      }
      update_gallery_settings: {
        Args: {
          p_cover_photo_path?: string
          p_extras_pago?: boolean
          p_gallery_id: string
          p_permite_download?: boolean
          p_watermark_enabled?: boolean
          p_watermark_text?: string
        }
        Returns: undefined
      }
      update_gallery_status: {
        Args: {
          p_finalized_at?: string
          p_gallery_id: string
          p_status: string
        }
        Returns: undefined
      }
    }
    Enums: {
      calculation_type: "mensal" | "semanal"
      workflow_stage_enum:
        | "evento_ensaio"
        | "copia"
        | "backup"
        | "curadoria"
        | "previas_enviadas"
        | "edicao"
        | "link_pronto"
        | "link_enviado"
        | "entrega_fisica"
        | "projeto_finalizado"
        | "edicao_base"
        | "edicao_final"
        | "album_em_andamento"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      calculation_type: ["mensal", "semanal"],
      workflow_stage_enum: [
        "evento_ensaio",
        "copia",
        "backup",
        "curadoria",
        "previas_enviadas",
        "edicao",
        "link_pronto",
        "link_enviado",
        "entrega_fisica",
        "projeto_finalizado",
        "edicao_base",
        "edicao_final",
        "album_em_andamento",
      ],
    },
  },
} as const
