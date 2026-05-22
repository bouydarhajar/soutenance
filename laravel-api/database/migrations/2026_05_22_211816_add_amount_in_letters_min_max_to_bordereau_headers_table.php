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
        Schema::table('bordereau_headers', function (Blueprint $table) {
            $table->text('amount_in_letters_min')->nullable();
            $table->text('amount_in_letters_max')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bordereau_headers', function (Blueprint $table) {
            $table->dropColumn('amount_in_letters_min');
            $table->dropColumn('amount_in_letters_max');
        });
    }
};
