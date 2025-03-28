/*
  # Fix Admin Features Migration

  1. Changes
    - Add existence checks for all tables
    - Use DO blocks for safe table creation
    - Keep same functionality but avoid conflicts

  2. Security
    - Maintain RLS policies
    - Keep audit logging
    - Preserve default data
*/

DO $$ 
BEGIN
  -- Content Reports
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'content_reports') THEN
    CREATE TABLE content_reports (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      reported_wheel_id uuid REFERENCES wheels(id) ON DELETE CASCADE,
      reporter_id uuid REFERENCES auth.users(id),
      reason text NOT NULL,
      status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
      admin_notes text,
      created_at timestamptz DEFAULT now(),
      resolved_at timestamptz,
      resolved_by uuid REFERENCES admin_users(id)
    );

    ALTER TABLE content_reports ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Content reports are manageable by admins only"
      ON content_reports
      FOR ALL
      TO authenticated
      USING (EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid()));

    CREATE TRIGGER content_reports_audit
      AFTER INSERT OR UPDATE OR DELETE ON content_reports
      FOR EACH ROW EXECUTE FUNCTION create_audit_log();
  END IF;

  -- Support Tickets
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'support_tickets') THEN
    CREATE TABLE support_tickets (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid REFERENCES auth.users(id),
      subject text NOT NULL,
      description text NOT NULL,
      status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
      priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
      assigned_to uuid REFERENCES admin_users(id),
      created_at timestamptz DEFAULT now(),
      updated_at timestamptz DEFAULT now(),
      resolved_at timestamptz
    );

    ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Support tickets are viewable by admins"
      ON support_tickets
      FOR SELECT
      TO authenticated
      USING (EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid()));

    CREATE POLICY "Support tickets are manageable by admins"
      ON support_tickets
      FOR ALL
      TO authenticated
      USING (EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid()));

    CREATE TRIGGER support_tickets_audit
      AFTER INSERT OR UPDATE OR DELETE ON support_tickets
      FOR EACH ROW EXECUTE FUNCTION create_audit_log();
  END IF;

  -- System Settings
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'system_settings') THEN
    CREATE TABLE system_settings (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      key text NOT NULL UNIQUE,
      value jsonb NOT NULL,
      description text,
      category text NOT NULL,
      created_at timestamptz DEFAULT now(),
      updated_at timestamptz DEFAULT now()
    );

    ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "System settings are manageable by super admins only"
      ON system_settings
      FOR ALL
      TO authenticated
      USING (EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid() 
        AND role = 'super_admin'
      ));

    CREATE TRIGGER system_settings_audit
      AFTER INSERT OR UPDATE OR DELETE ON system_settings
      FOR EACH ROW EXECUTE FUNCTION create_audit_log();

    -- Insert default system settings if table was just created
    INSERT INTO system_settings (key, value, description, category) VALUES
      ('wheel_limits', '{"max_labels": 50, "max_wheels_per_user": 100}', 'Wheel creation limits', 'limits'),
      ('analytics_settings', '{"tracking_enabled": true, "retention_days": 90}', 'Analytics configuration', 'analytics'),
      ('email_settings', '{"from_email": "noreply@wheelchance.com", "smtp_enabled": false}', 'Email configuration', 'email'),
      ('security_settings', '{"max_login_attempts": 5, "session_timeout": 3600}', 'Security configuration', 'security');
  END IF;

  -- Email Templates
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'email_templates') THEN
    CREATE TABLE email_templates (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL UNIQUE,
      subject text NOT NULL,
      content text NOT NULL,
      variables jsonb NOT NULL DEFAULT '[]',
      created_at timestamptz DEFAULT now(),
      updated_at timestamptz DEFAULT now()
    );

    ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Email templates are manageable by admins"
      ON email_templates
      FOR ALL
      TO authenticated
      USING (EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid()));

    CREATE TRIGGER email_templates_audit
      AFTER INSERT OR UPDATE OR DELETE ON email_templates
      FOR EACH ROW EXECUTE FUNCTION create_audit_log();

    -- Insert default email templates if table was just created
    INSERT INTO email_templates (name, subject, content, variables) VALUES
      ('welcome_email', 'Welcome to WheelChance!', 'Hello {{name}},\n\nWelcome to WheelChance! We''re excited to have you join our community.\n\nBest regards,\nThe WheelChance Team', '["name"]'),
      ('password_reset', 'Password Reset Request', 'Hello {{name}},\n\nYou have requested to reset your password. Click the link below to proceed:\n\n{{reset_link}}\n\nBest regards,\nThe WheelChance Team', '["name", "reset_link"]');
  END IF;

  -- Feature Flags
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'feature_flags') THEN
    CREATE TABLE feature_flags (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL UNIQUE,
      description text,
      enabled boolean NOT NULL DEFAULT false,
      rules jsonb DEFAULT '{}',
      created_at timestamptz DEFAULT now(),
      updated_at timestamptz DEFAULT now()
    );

    ALTER TABLE feature_flags ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Feature flags are manageable by super admins only"
      ON feature_flags
      FOR ALL
      TO authenticated
      USING (EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid() 
        AND role = 'super_admin'
      ));

    CREATE TRIGGER feature_flags_audit
      AFTER INSERT OR UPDATE OR DELETE ON feature_flags
      FOR EACH ROW EXECUTE FUNCTION create_audit_log();

    -- Insert default feature flags if table was just created
    INSERT INTO feature_flags (name, description, enabled) VALUES
      ('advanced_analytics', 'Enable advanced analytics features', false),
      ('email_notifications', 'Enable email notifications', true),
      ('beta_features', 'Enable beta features', false);
  END IF;
END $$;