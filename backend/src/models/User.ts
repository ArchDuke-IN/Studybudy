import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  otp_secret?: string;
  otp_expires?: Date;
  profile: {
    name?: string;
    age?: number;
    height?: number;
    weight?: number;
    daily_goals?: {
      steps?: number;
      sleep_hours?: number;
      posture_minutes?: number;
    };
  };
  wallet_balance: number;
  privacy_mode: boolean;
  created_at: Date;
  updated_at: Date;
}

const UserSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: function(v: string) {
          // Basic .edu validation as per PRD
          return v.endsWith('.edu') || v.includes('.edu.');
        },
        message: 'Email must be a university email address (.edu)'
      }
    },
    otp_secret: {
      type: String,
      select: false // Don't return by default
    },
    otp_expires: {
      type: Date,
      select: false
    },
    profile: {
      name: { type: String },
      age: { type: Number },
      height: { type: Number }, // in cm
      weight: { type: Number }, // in kg
      daily_goals: {
        steps: { type: Number, default: 10000 },
        sleep_hours: { type: Number, default: 8 },
        posture_minutes: { type: Number, default: 60 }
      }
    },
    wallet_balance: {
      type: Number,
      default: 0,
      min: 0
    },
    privacy_mode: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

export default mongoose.model<IUser>('User', UserSchema);
