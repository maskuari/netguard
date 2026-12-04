<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (! Schema::hasColumn('users', 'is_teacher')) {
            Schema::table('users', function (Blueprint $table) {
                $table->boolean('is_teacher')->default(false)->index();
            });
        }

        if (! Schema::hasColumn('users', 'school_group_id')) {
            Schema::table('users', function (Blueprint $table) {
                $table->foreignId('school_group_id')->nullable();
            });
        }

        Schema::table('users', function (Blueprint $table) {
            $table->foreign('school_group_id')->references('id')->on('school_groups')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('school_group_id');
            $table->dropIndex(['is_teacher']);
            $table->dropColumn('is_teacher');
        });
    }
};
